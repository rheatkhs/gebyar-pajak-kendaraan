<!DOCTYPE html>
<html lang="id">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Berita Acara Penyerahan Hadiah - {{ $winner->tnkb }}</title>
    <style>
        @page {
            margin: 1.2cm 1.5cm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #111;
            font-size: 10pt;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            border-bottom: 3px double #000;
            padding-bottom: 6px;
            margin-bottom: 14px;
        }
        .header h3 {
            margin: 0;
            font-size: 12pt;
            font-weight: bold;
            text-transform: uppercase;
        }
        .header h2 {
            margin: 3px 0;
            font-size: 13pt;
            font-weight: bold;
            text-transform: uppercase;
        }
        .header p {
            margin: 1px 0;
            font-size: 8.5pt;
            color: #333;
        }
        .title {
            text-align: center;
            margin: 14px 0;
        }
        .title h4 {
            margin: 0;
            font-size: 12pt;
            text-decoration: underline;
            text-transform: uppercase;
            font-weight: bold;
        }
        .title span {
            font-size: 9pt;
            display: block;
            margin-top: 3px;
        }
        .intro {
            text-align: justify;
            margin-bottom: 12px;
            font-size: 9.5pt;
        }
        .section-title {
            font-weight: bold;
            font-size: 10pt;
            margin-top: 10px;
            margin-bottom: 5px;
            text-transform: uppercase;
        }
        table.info-table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 9.5pt;
        }
        table.info-table td {
            padding: 6px 8px;
            border: 1px solid #333;
            vertical-align: top;
        }
        table.info-table td.label {
            width: 30%;
            font-weight: bold;
            background-color: #f5f5f5;
        }
        .closing {
            margin-top: 14px;
            font-size: 9.5pt;
            text-align: justify;
        }
        table.sign {
            width: 100%;
            margin-top: 30px;
            border-collapse: collapse;
            font-size: 9pt;
        }
        table.sign td {
            text-align: center;
            vertical-align: top;
            width: 50%;
            padding: 0 20px;
        }
        .sign-space {
            height: 70px;
        }
        .name {
            font-weight: bold;
            text-decoration: underline;
        }
        .meterai-box {
            width: 100px;
            height: 50px;
            border: 1px dashed #666;
            margin: 5px auto;
            text-align: center;
            font-size: 8pt;
            color: #666;
            padding-top: 15px;
        }
    </style>
</head>
<body>

    <div class="header">
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="width: 15%; text-align: left; vertical-align: middle;">
                    <img src="{{ public_path('images/logo-pekalongan.png') }}" style="width: 55px; height: auto;" />
                </td>
                <td style="width: 70%; text-align: center; vertical-align: middle;">
                    <h3 style="margin: 0; font-size: 10pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">Pemerintah Kota Pekalongan</h3>
                    <h2 style="margin: 2px 0; font-size: 12pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">Badan Pengelola Keuangan dan Aset Daerah (BPKAD) Kota Pekalongan</h2>
                    <p style="margin: 1px 0; font-size: 7.5pt; color: #222;">Jalan Sriwijaya Nomor 44 Kota Pekalongan, Provinsi Jawa Tengah &bull; Kode Pos 51111</p>
                    <p style="margin: 1px 0; font-size: 7.5pt; color: #222;">Telepon (0285) 429451 &bull; Laman: bakeuda.pekalongankota.go.id</p>
                    <div style="margin-top: 3px; font-size: 8pt; font-weight: bold; border-top: 1px solid #333; display: inline-block; padding-top: 2px; width: 80%;">
                        Bekerjasama dengan UPPD / SAMSAT KOTA PEKALONGAN
                    </div>
                </td>
                <td style="width: 15%;"></td>
            </tr>
        </table>
    </div>

    <div class="title">
        <h4>Berita Acara Penyerahan Hadiah</h4>
        <span>Nomor: BAST-HADIAH / {{ date('Y') }} / {{ $winner->id }}</span>
    </div>

    <div class="intro">
        <p>Pada hari ini <strong>{{ $dateString }}</strong>, bertempat di Kantor BPKAD / SAMSAT Kota Pekalongan, telah diserahterimakan hadiah utama/hiburan program <strong>Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ date('Y') }}</strong> kepada pemenang yang sah:</p>
    </div>

    <div class="section-title">I. Identitas Penerima Hadiah (Pemenang)</div>
    <table class="info-table">
        <tr>
            <td class="label">Nama Pemilik</td>
            <td><strong>{{ $winner->nama_pemilik }}</strong></td>
        </tr>
        <tr>
            <td class="label">Nomor Polisi (TNKB)</td>
            <td><strong>{{ $winner->tnkb }}</strong></td>
        </tr>
        <tr>
            <td class="label">Alamat Sesuai STNK</td>
            <td>{{ $winner->alamat }}</td>
        </tr>
        <tr>
            <td class="label">Kategori Hadiah</td>
            <td>{{ $winner->prize_name }} ({{ strtoupper($winner->prize_category) }})</td>
        </tr>
        <tr>
            <td class="label">Waktu Pengundian</td>
            <td>{{ \Carbon\Carbon::parse($winner->drawn_at)->translatedFormat('d F Y H:i') }} WIB</td>
        </tr>
    </table>

    <div class="section-title">II. Ketentuan Penyerahan</div>
    <div class="intro">
        <p>1. Hadiah diserahkan dalam kondisi baik dan disaksikan oleh panitia penyelenggara.</p>
        <p>2. Segala kewajiban pajak hadiah atau administrasi balik nama (jika ada) ditanggung oleh pemenang sesuai ketentuan yang berlaku.</p>
        <p>3. Dengan ditandatanganinya Berita Acara ini, maka Pihak Pertama telah resmi menyerahkan hadiah dan Pihak Kedua telah menerima hadiah tersebut dengan lengkap.</p>
    </div>

    <div class="closing">
        <p>Demikian Berita Acara Serah Terima Hadiah ini dibuat dengan sebenarnya dan ditandatangani oleh kedua belah pihak untuk dipergunakan sebagaimana mestinya.</p>
    </div>

    <table class="sign">
        <tr>
            <td>
                Pihak Pertama,<br>
                <strong>Panitia Penyelenggara</strong><br>
                <span>BPKAD / SAMSAT Kota Pekalongan</span>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
            </td>
            <td>
                Pihak Kedua,<br>
                <strong>Penerima Hadiah (Pemenang)</strong>
                <div class="meterai-box">TEMPEL<br>METERAI Rp10.000</div>
                <div class="name">{{ $winner->nama_pemilik }}</div>
            </td>
        </tr>
    </table>

</body>
</html>
