<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Berita Acara Pengundian - Gebyar Pajak Kendaraan Kota Pekalongan</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 1.5cm;
        }
        body {
            font-family: 'Times New Roman', Times, serif;
            color: #000;
            background: #fff;
            margin: 0;
            padding: 20px;
            font-size: 11pt;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            border-bottom: 3px double #000;
            padding-bottom: 12px;
            margin-bottom: 16px;
        }
        .header h3 {
            margin: 0;
            font-size: 14pt;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .header h2 {
            margin: 4px 0;
            font-size: 16pt;
            font-weight: 800;
            text-transform: uppercase;
        }
        .header p {
            margin: 2px 0;
            font-size: 9.5pt;
        }
        .title {
            text-align: center;
            margin: 18px 0;
        }
        .title h4 {
            margin: 0;
            font-size: 13pt;
            text-decoration: underline;
            text-transform: uppercase;
            font-weight: bold;
        }
        .title span {
            font-size: 10pt;
            display: block;
            margin-top: 3px;
        }
        .content {
            text-align: justify;
            margin-bottom: 16px;
        }
        table.data {
            width: 100%;
            border-collapse: collapse;
            margin: 14px 0;
            font-size: 10pt;
        }
        table.data th, table.data td {
            border: 1px solid #000;
            padding: 6px 8px;
        }
        table.data th {
            background-color: #f2f2f2;
            text-align: center;
            font-weight: bold;
        }
        .signature-table {
            width: 100%;
            margin-top: 30px;
            border-collapse: collapse;
            font-size: 10pt;
        }
        .signature-table td {
            text-align: center;
            vertical-align: top;
            padding: 8px 4px;
            width: 25%;
        }
        .sign-space {
            height: 70px;
        }
        .name {
            font-weight: bold;
            text-decoration: underline;
        }
        .no-print {
            position: fixed;
            top: 20px;
            right: 20px;
            display: flex;
            gap: 10px;
            background: #1e293b;
            padding: 12px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1000;
        }
        .btn {
            background: #f59e0b;
            color: #000;
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            font-weight: bold;
            cursor: pointer;
            text-decoration: none;
            font-family: sans-serif;
            font-size: 13px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        .btn-pdf {
            background: #3b82f6;
            color: #fff;
        }
        @media print {
            .no-print {
                display: none !important;
            }
            body {
                padding: 0;
            }
        }
    </style>
</head>
<body>

    <div class="no-print">
        <button class="btn" onclick="window.print()">🖨️ Cetak Dokumen</button>
        <a class="btn btn-pdf" href="{{ route('berita-acara.pdf') }}">📥 Unduh PDF</a>
    </div>

    <div class="header">
        <h3>Pemerintah Kota Pekalongan</h3>
        <h2>Badan Pengelola Keuangan dan Aset Daerah (BPKAD) Kota Pekalongan</h2>
        <p>Jl. Sriwijaya No.44, Podosugih, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51111</p>
        <p>Bekerjasama dengan <strong>UPPD/SAMSAT KOTA PEKALONGAN</strong></p>
        <p>Jl. Gajah Mada Bar. No.125, Tirto, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51118</p>
    </div>

    <div class="title">
        <h4>Berita Acara Pengundian Hadiah</h4>
        <span>Nomor: BA.UNDIAN / {{ date('Y') }} / {{ date('m') }} / {{ rand(100, 999) }}</span>
    </div>

    <div class="content">
        <p>Pada hari ini <strong>{{ $eventDate }}</strong> bertempat di Kota Pekalongan, telah dilaksanakan proses Pengundian Hadiah Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ date('Y') }} menggunakan Sistem Undian Digital dengan Algoritma Kriptografis Acak Berkeadilan (CSPRNG).</p>
        <p>Proses pengundian disaksikan dan diverifikasi secara langsung oleh para saksi yang berwenang, dengan hasil penetapan pemenang yang sah sebagai berikut:</p>
    </div>

    <table class="data">
        <thead>
            <tr>
                <th style="width: 5%;">No</th>
                <th style="width: 20%;">Kategori / Hadiah</th>
                <th style="width: 18%;">TNKB (Plat No)</th>
                <th style="width: 25%;">Nama Pemilik</th>
                <th style="width: 32%;">Alamat Wajib Pajak</th>
            </tr>
        </thead>
        <tbody>
            @forelse($winners as $index => $w)
                <tr>
                    <td style="text-align: center;">{{ $index + 1 }}</td>
                    <td>
                        <strong>{{ $w->prize_name }}</strong><br>
                        <small style="color: #444;">({{ strtoupper($w->prize_category) }})</small>
                    </td>
                    <td style="text-align: center; font-weight: bold; font-family: monospace; font-size: 11pt;">{{ $w->tnkb }}</td>
                    <td>{{ $w->nama_pemilik }}</td>
                    <td>{{ $w->alamat }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="5" style="text-align: center; padding: 20px; font-style: italic;">Belum ada pemenang yang disahkan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="content">
        <p>Demikian Berita Acara ini dibuat dengan sebenarnya dan mempunyai kekuatan hukum yang mengikat, untuk dipergunakan sebagaimana mestinya.</p>
    </div>

    <table class="signature-table">
        <tr>
            <td>
                Mengetahui,<br>
                <strong>Notaris</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div>NIP/NPP.</div>
            </td>
            <td>
                Saksi,<br>
                <strong>Kepolisian Resor</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div>Pangkat / NRP.</div>
            </td>
            <td>
                Saksi,<br>
                <strong>Dinas Sosial</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div>NIP.</div>
            </td>
            <td>
                Kota Pekalongan, {{ date('d F Y') }}<br>
                <strong>Ketua Panitia</strong>
                <div class="sign-space"></div>
                <div class="name">( ............................................ )</div>
                <div>Ketua Pelaksana</div>
            </td>
        </tr>
    </table>

</body>
</html>
