Add-Type -AssemblyName System.Drawing

$srcPath = 'public\assets\images\projects-hero-user.jpg'
$bmp = New-Object System.Drawing.Bitmap($srcPath)

# 1. Create a Feathered PNG where all 4 borders fade smoothly to transparent
$feathered = New-Object System.Drawing.Bitmap($bmp.Width, $bmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

$w = $bmp.Width
$h = $bmp.Height
$fadeX = 60 # pixels to fade on left and right
$fadeY = 50 # pixels to fade on top and bottom

for ($x = 0; $x -lt $w; $x++) {
    for ($y = 0; $y -lt $h; $y++) {
        $p = $bmp.GetPixel($x, $y)
        
        # Calculate alpha based on distance from borders
        $ax = 1.0
        if ($x -lt $fadeX) { $ax = $x / $fadeX }
        elseif ($x -gt ($w - $fadeX)) { $ax = ($w - 1 - $x) / $fadeX }

        $ay = 1.0
        if ($y -lt $fadeY) { $ay = $y / $fadeY }
        elseif ($y -gt ($h - $fadeY)) { $ay = ($h - 1 - $y) / $fadeY }

        $alphaFactor = [Math]::Min($ax, $ay)
        $finalA = [int](255 * $alphaFactor)

        $newP = [System.Drawing.Color]::FromArgb($finalA, $p.R, $p.G, $p.B)
        $feathered.SetPixel($x, $y, $newP)
    }
}

$feathered.Save('public\assets\images\projects-devices-feathered.png', [System.Drawing.Imaging.ImageFormat]::Png)
$feathered.Save('assets\images\projects-devices-feathered.png', [System.Drawing.Imaging.ImageFormat]::Png)

$feathered.Dispose()
$bmp.Dispose()
Write-Host "Feathered PNG created successfully!"
