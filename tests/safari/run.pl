#!/usr/bin/perl
# Walks the main paths in the real Safari on a Mac. Needs only the perl and curl that come with macOS: no driver, no setting to change.
# perl tests/safari/run.pl               the published site
# APP=app perl tests/safari/run.pl       the files in this folder
# NOOPEN=1 only prints the address, to open in any browser by hand. OUT=file keeps the whole result.
# It serves the site through this computer with a test page around it, opens that page in Safari and prints what the page reports. Keep the window in front until it ends.
use strict; use warnings; use IO::Socket::INET; use File::Basename; use File::Temp 'tempdir'; use JSON::PP;
$| = 1; $SIG{CHLD} = 'IGNORE'; $SIG{PIPE} = 'IGNORE';
my ($app, $live, $here, $kept, $main) = ($ENV{APP}, 'https://alexstarcodebase.github.io/repair-atlas/', dirname(__FILE__), tempdir(CLEANUP => 0), $$);
my %type = (html => 'text/html; charset=utf-8', js => 'text/javascript', css => 'text/css', jpg => 'image/jpeg');
# The drawing is kept readable so that the page can tell whether something was drawn. Copied text is noted, because a browser only allows copying after a real click.
my $hook = q{<script>(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,o){return g.call(this,k,/webgl/.test(k)?{...o,preserveDrawingBuffer:true}:o)};window.errs=[];addEventListener('error',e=>errs.push(e.message||'did not load: '+(e.target.src||e.target.href)),true);addEventListener('unhandledrejection',e=>errs.push(String(e.reason)));window.copied=[];try{navigator.clipboard.writeText=t=>(copied.push(t),Promise.resolve())}catch(x){}})()</script>};
sub slurp { my $f = shift; open my $h, '<:raw', $f or return; local $/; my $d = <$h>; $d }
sub site { my $f = shift; return slurp("$app/$f") if $app; my $to = "$kept/" . unpack('H*', $f); if (!-e $to) { system('curl', '-fsS', '--retry', '2', '-o', "$to.$$", $live . $f) == 0 or return; rename "$to.$$", $to } slurp($to) }
sub answer { my ($c, $code, $kind, $d) = @_; print $c "HTTP/1.1 $code\r\nContent-Type: $kind\r\nContent-Length: " . length($d) . "\r\nConnection: close\r\n\r\n$d" }
sub serve {
  my $c = shift; my ($way, $p) = split ' ', <$c> // ''; return unless defined $p; my $size = 0; while (my $l = <$c>) { last if $l =~ /^\r?\n$/; $size = $1 if $l =~ /^content-length:\s*(\d+)/i }
  $p =~ s/\?.*//; $p =~ s/%([0-9a-f]{2})/chr hex $1/gie;
  if ($way eq 'POST') { read($c, my $b, $size); answer($c, '200 OK', 'text/plain', ''); my $m = decode_json($b); binmode STDOUT, ':utf8'; if ($m->{line}) { print "$m->{line}\n"; return }
    print "\n$m->{checks} checks, $m->{failed} failed. $m->{version}\n$m->{agent}\n$m->{size}\n"; if ($ENV{OUT}) { open(my $o, '>', $ENV{OUT}); print $o $b } kill $m->{failed} ? 'USR2' : 'USR1', $main; return }
  return answer($c, '200 OK', $type{html}, slurp("$here/page.html")) if $p eq '/';
  my $d; if ($p =~ m{^/site/(.*)$} && $p !~ /\.\./) { my $f = $1 || 'index.html'; $d = site($f); if (defined $d) { $d =~ s/<head>/<head>$hook/ if $f eq 'index.html'; my ($x) = $f =~ /\.(\w+)$/; return answer($c, '200 OK', $type{$x // ''} || 'application/octet-stream', $d) } }
  answer($c, '404 Not Found', 'text/plain', '');
}
my $s = IO::Socket::INET->new(LocalAddr => '127.0.0.1', LocalPort => $ENV{PORT} || 0, Listen => 50, ReuseAddr => 1) or die "No port: $!"; my $u = 'http://127.0.0.1:' . $s->sockport . '/'; print "$u\n";
$SIG{USR1} = sub { exit 0 }; $SIG{USR2} = sub { exit 1 }; $SIG{ALRM} = sub { print "No result after 10 minutes. Was the window covered or closed?\n"; exit 1 }; alarm 600;
system('open', '-a', 'Safari', $u) unless $ENV{NOOPEN};
# One process for each request: a browser opens spare connections that it never uses.
while (1) { my $c = $s->accept or next; my $k = fork; if (!$k) { $SIG{CHLD} = 'DEFAULT'; alarm 60; $SIG{ALRM} = 'DEFAULT'; close $s; serve($c); close $c; require POSIX; STDOUT->flush; POSIX::_exit(0) } close $c }
