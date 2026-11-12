<!DOCTYPE html>
<html lang="id">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Berita Acara Pengundian Hadiah</title>
    <style>
        @page {
            margin: 1.2cm 1.5cm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #111;
            font-size: 10pt;
            line-height: 1.35;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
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
            font-size: 14pt;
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
        table.data {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 9pt;
        }
        table.data th, table.data td {
            border: 1px solid #333;
            padding: 5px 6px;
        }
        table.data th {
            background-color: #eee;
            text-align: center;
            font-weight: bold;
        }
        .closing {
            margin-top: 14px;
            font-size: 9.5pt;
        }
        table.sign {
            width: 100%;
            margin-top: 25px;
            border-collapse: collapse;
            font-size: 9pt;
        }
        table.sign td {
            text-align: center;
            vertical-align: top;
            width: 25%;
            padding: 0 4px;
        }
        .sign-space {
            height: 60px;
        }
        .name {
            font-weight: bold;
            text-decoration: underline;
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
                    <h3 style="margin: 0; font-size: 11pt; font-weight: bold; text-transform: uppercase;">Pemerintah Kota Pekalongan</h3>
                    <h2 style="margin: 3px 0; font-size: 13pt; font-weight: bold; text-transform: uppercase;">Badan Pengelola Keuangan dan Aset Daerah (BPKAD) Kota Pekalongan</h2>
                    <p style="margin: 1px 0; font-size: 8pt; color: #333;">Jl. Sriwijaya No.44, Podosugih, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51111</p>
                    <p style="margin: 1px 0; font-size: 8.5pt; color: #111;">Bekerjasama dengan <strong>UPPD/SAMSAT KOTA PEKALONGAN</strong></p>
                    <p style="margin: 1px 0; font-size: 8pt; color: #333;">Jl. Gajah Mada Bar. No.125, Tirto, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51118</p>
                </td>
                <td style="width: 15%;"></td>
            </tr>
        </table>
    </div>

    <div class="title">
        <h4>Berita Acara Pengundian Hadiah</h4>
        <span>Nomor: BA.UNDIAN / {{ date('Y') }} / {{ date('m') }} / {{ rand(100, 999) }}</span>
    </div>

    <div class="intro">
        <p>Pada hari ini <strong>{{ $eventDate }}</strong> bertempat di Kota Pekalongan, telah dilaksanakan proses Pengundian Hadiah Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ date('Y') }} menggunakan Sistem Undian Digital dengan Algoritma Kriptografis Acak Berkeadilan (CSPRNG).</p>
        <p>Proses pengundian disaksikan dan diverifikasi secara langsung oleh para saksi yang berwenang, dengan hasil penetapan pemenang yang sah sebagai berikut:</p>
    </div>

    <table class="data">
        <thead>
            <tr>
                <th style="width: 5%;">No</th>
                <th style="width: 22%;">Kategori / Hadiah</th>
                <th style="width: 18%;">TNKB (Plat No)</th>
                <th style="width: 25%;">Nama Pemilik</th>
                <th style="width: 30%;">Alamat Wajib Pajak</th>
            </tr>
        </thead>
        <tbody>
            @forelse($winners as $index => $w)
                <tr>
                    <td style="text-align: center;">{{ $index + 1 }}</td>
                    <td>
                        <strong>{{ $w->prize_name }}</strong><br>
                        <span style="font-size: 8pt; color: #555;">({{ strtoupper($w->prize_category) }})</span>
                    </td>
                    <td style="text-align: center; font-weight: bold; font-family: monospace;">{{ $w->tnkb }}</td>
                    <td>{{ $w->nama_pemilik }}</td>
                    <td>{{ $w->alamat }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="5" style="text-align: center; padding: 15px; font-style: italic;">Belum ada pemenang yang disahkan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="closing">
        <p>Demikian Berita Acara ini dibuat dengan sebenarnya dan mempunyai kekuatan hukum yang mengikat, untuk dipergunakan sebagaimana mestinya.</p>
    </div>

    <table class="sign">
        <tr>
            <td>
                Mengetahui,<br>
                <strong>Notaris</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div style="font-size: 8pt;">NIP/NPP.</div>
            </td>
            <td>
                Saksi,<br>
                <strong>Kepolisian Resor</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div style="font-size: 8pt;">Pangkat / NRP.</div>
            </td>
            <td>
                Saksi,<br>
                <strong>Dinas Sosial</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div style="font-size: 8pt;">NIP.</div>
            </td>
            <td>
                Kota Pekalongan, {{ date('d F Y') }}<br>
                <strong>Ketua Panitia</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div style="font-size: 8pt;">Ketua Pelaksana</div>
            </td>
        </tr>
    </table>

</body>
</html>
