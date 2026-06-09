# DODTC Image Download Script
# Downloads all site images from live dodtc.com CDN to /public/images/

$baseDir = "C:\Users\Tristan\OneDrive\Desktop\dodtc\site\public\images"
$GCS = "https://storage.googleapis.com/msgsndr/M1M2g1m08bZJjvl6DuHS/media"
$FS  = "https://assets.cdn.filesafe.space/M1M2g1m08bZJjvl6DuHS/media"

# Create directories
foreach ($d in @("courses","instructors","clients")) {
    New-Item -ItemType Directory -Force -Path "$baseDir\$d" | Out-Null
}

$downloads = @(
    # ── Hero / General ────────────────────────────────────────────────────────
    @{ src = "$FS/675697c1b779b24565893a7d.jpeg";   dest = "$baseDir\hero-bg.jpg" },
    @{ src = "$GCS/6756e499988a5fafbea19474.jpeg";   dest = "$baseDir\why-choose-us.jpg" },
    @{ src = "$FS/65f6dc92eb7c347fee74df86.png";     dest = "$baseDir\logo.png" },

    # ── Instructors ───────────────────────────────────────────────────────────
    @{ src = "$FS/678788cec2734489a371ce24.png";     dest = "$baseDir\instructors\pierre-colombel.jpg" },
    @{ src = "$FS/67669835e3599e7b5ab51b24.png";     dest = "$baseDir\instructors\raymond-hughes.jpg" },

    # ── Courses — CompTIA ─────────────────────────────────────────────────────
    @{ src = "$GCS/676aa1b6cd5e726287c651cf.jpeg";   dest = "$baseDir\courses\comptia-security-plus.jpg" },
    @{ src = "$GCS/67c818cc492ec0c254e8491e.jpeg";   dest = "$baseDir\courses\comptia-securityx.jpg" },
    @{ src = "$GCS/676b87062ec4eb1f7d4bd6c4.jpeg";   dest = "$baseDir\courses\comptia-cysa.jpg" },
    @{ src = "$GCS/677e1a51d4ebc47524d9c15e.png";    dest = "$baseDir\courses\comptia-casp.jpg" },
    @{ src = "$GCS/677635979be26bcbac4f0ff6.jpeg";   dest = "$baseDir\courses\comptia-network-plus.jpg" },
    @{ src = "$GCS/67656cfaa23420ea82c16861.jpeg";   dest = "$baseDir\courses\comptia-pentest.jpg" },
    @{ src = "$GCS/676a90b4cd5e721278c64c7e.jpeg";   dest = "$baseDir\courses\comptia-cloud.jpg" },
    @{ src = "$GCS/676405cb46935109d24ef717.jpeg";   dest = "$baseDir\courses\comptia-a-plus.jpg" },
    @{ src = "$GCS/6788d3f8c2734468af741382.jpeg";   dest = "$baseDir\courses\comptia-linux.jpg" },
    @{ src = "$GCS/677e1a51d4ebc47524d9c15e.png";    dest = "$baseDir\courses\comptia-server.jpg" },
    @{ src = "$GCS/677e1a51d4ebc47524d9c15e.png";    dest = "$baseDir\courses\comptia-project.jpg" },
    @{ src = "$GCS/67b5ae5188b2f74cc936f47e.jpeg";   dest = "$baseDir\courses\comptia-itf.jpg" },

    # ── Courses — EC Council ──────────────────────────────────────────────────
    @{ src = "$GCS/676a9fc55147d196cc2d9b34.jpeg";   dest = "$baseDir\courses\ec-council-ceh.jpg" },
    @{ src = "$GCS/676b89d82ec4eb80fc4be4d9.jpeg";   dest = "$baseDir\courses\ec-council-chfi.jpg" },
    @{ src = "$GCS/6788d3f8671b4d7fd3e7cd27.jpeg";   dest = "$baseDir\courses\ec-council-cnd.jpg" },
    @{ src = "$GCS/6788d3f83a4480dc57efddeb.jpeg";   dest = "$baseDir\courses\ec-council-cciso.jpg" },

    # ── Courses — ISC2 ────────────────────────────────────────────────────────
    @{ src = "$GCS/676a96adcd5e720cd6c64e18.jpeg";   dest = "$baseDir\courses\isc2-cissp.jpg" },
    @{ src = "$GCS/6788d3f8671b4d4089e7cd26.jpeg";   dest = "$baseDir\courses\isc2-cc.jpg" },
    @{ src = "$GCS/6788d3f876959f701ee923e3.jpeg";   dest = "$baseDir\courses\isc2-ccsp.jpg" },
    @{ src = "$GCS/677f637a81255be56e08ba35.jpeg";   dest = "$baseDir\courses\isc2-cgrc.jpg" },
    @{ src = "$GCS/6788d3f8c273444965741383.jpeg";   dest = "$baseDir\courses\isc2-sscp.jpg" },

    # ── Courses — ISACA ───────────────────────────────────────────────────────
    @{ src = "$GCS/676a9ce15147d14b662d9a72.jpeg";   dest = "$baseDir\courses\isaca-cism.jpg" },
    @{ src = "$GCS/6788d3f8dbd69c2cabe1f237.jpeg";   dest = "$baseDir\courses\isaca-cisa.jpg" },

    # ── Courses — PMI ─────────────────────────────────────────────────────────
    @{ src = "$GCS/676b88a8540e1739395f33bb.jpeg";   dest = "$baseDir\courses\pmi-pmp.jpg" },

    # ── Courses — Cisco ───────────────────────────────────────────────────────
    @{ src = "$GCS/67656e6f11ca4e6c75f7dc51.jpeg";   dest = "$baseDir\courses\cisco-ccna.jpg" },
    @{ src = "$GCS/6788d3f876959f1f1fe923e2.jpeg";   dest = "$baseDir\courses\cisco-ccnp.jpg" },

    # ── Courses — AWS ─────────────────────────────────────────────────────────
    @{ src = "$GCS/6788d3f83a44804e15efdded.jpeg";   dest = "$baseDir\courses\aws.jpg" },

    # ── Client / Military Branch Logos ────────────────────────────────────────
    @{ src = "$GCS/67580dbdda8c39270a3e9db1.png";   dest = "$baseDir\clients\client-1.png" },
    @{ src = "$GCS/67580dbdda8c3962a83e9dad.png";   dest = "$baseDir\clients\client-2.png" },
    @{ src = "$GCS/67580dbdb5c0945ca3512ef1.png";   dest = "$baseDir\clients\client-3.png" },
    @{ src = "$GCS/67580dbdb5c0948008512ef3.png";   dest = "$baseDir\clients\client-4.png" },
    @{ src = "$GCS/67580dbdda8c39c6093e9db2.png";   dest = "$baseDir\clients\client-5.png" },
    @{ src = "$GCS/67580dbdb5c094a896512ef2.png";   dest = "$baseDir\clients\client-6.png" },
    @{ src = "$GCS/67580dbdb5c0941648512ef4.png";   dest = "$baseDir\clients\client-7.png" },
    @{ src = "$GCS/67580dbdda8c3982903e9daf.png";   dest = "$baseDir\clients\client-8.png" },
    @{ src = "$GCS/67580dbd3c5cd52c11afd38f.png";   dest = "$baseDir\clients\client-9.png" },
    @{ src = "$GCS/67580dbdda8c39ce823e9db0.png";   dest = "$baseDir\clients\client-10.png" }
)

$success = 0; $failed = 0
$total = $downloads.Count
$i = 0

foreach ($dl in $downloads) {
    $i++
    $name = Split-Path $dl.dest -Leaf
    Write-Host "[$i/$total] $name..." -NoNewline
    try {
        Invoke-WebRequest -Uri $dl.src -OutFile $dl.dest -UseBasicParsing -TimeoutSec 30 -ErrorAction Stop
        $size = (Get-Item $dl.dest).Length
        Write-Host " OK ($([math]::Round($size/1KB,0)) KB)" -ForegroundColor Green
        $success++
    } catch {
        Write-Host " FAILED: $($_.Exception.Message)" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  $success downloaded, $failed failed  " -ForegroundColor $(if ($failed -eq 0) { 'Green' } else { 'Yellow' })
Write-Host "=====================================" -ForegroundColor Cyan
