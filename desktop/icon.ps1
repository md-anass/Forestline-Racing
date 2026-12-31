# Draws the program icon: a road running to an orange sun over snow
param([string]$Out)
Add-Type -AssemblyName System.Drawing
$b = New-Object Drawing.Bitmap 256, 256; $g = [Drawing.Graphics]::FromImage($b); $g.SmoothingMode = 'AntiAlias'
function Get-Ink($c) { New-Object Drawing.SolidBrush ([Drawing.ColorTranslator]::FromHtml($c)) }
function Get-Points($v) { $p = @(); for ($i = 0; $i -lt $v.Count; $i += 2) { $p += New-Object Drawing.PointF $v[$i], $v[$i + 1] }; , [Drawing.PointF[]]$p }
$g.FillRectangle((Get-Ink '#10151b'), 0, 0, 256, 256); $g.FillEllipse((Get-Ink '#ff5a1f'), 68, 44, 120, 120)
$g.FillPolygon((Get-Ink '#a9b8c4'), (Get-Points @(0, 150, 60, 92, 104, 136, 150, 100, 256, 156, 256, 256, 0, 256)))
$g.FillPolygon((Get-Ink '#e9f0f5'), (Get-Points @(0, 162, 256, 162, 256, 256, 0, 256)))
$g.FillPolygon((Get-Ink '#1b232c'), (Get-Points @(118, 162, 138, 162, 214, 256, 42, 256)))
$g.FillPolygon((Get-Ink '#ff5a1f'), (Get-Points @(126, 176, 130, 176, 133, 200, 123, 200))); $g.FillPolygon((Get-Ink '#ff5a1f'), (Get-Points @(121, 214, 135, 214, 140, 256, 116, 256)))
$m = New-Object IO.MemoryStream; $b.Save($m, [Drawing.Imaging.ImageFormat]::Png); $d = $m.ToArray(); $f = [IO.File]::Create($Out); $w = New-Object IO.BinaryWriter $f
$w.Write([uint16]0); $w.Write([uint16]1); $w.Write([uint16]1); $w.Write([byte[]](0, 0, 0, 0)); $w.Write([uint16]1); $w.Write([uint16]32); $w.Write([uint32]$d.Length); $w.Write([uint32]22); $w.Write($d); $w.Close()
