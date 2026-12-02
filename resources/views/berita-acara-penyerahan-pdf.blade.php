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
            font-size: 9.5pt;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
            margin-bottom: 12px;
        }
        .title {
            text-align: center;
            margin: 10px 0 14px 0;
        }
        .title h4 {
            margin: 0;
            font-size: 12pt;
            text-decoration: underline;
            text-transform: uppercase;
            font-weight: bold;
        }
        .title h3 {
            margin: 2px 0;
            font-size: 11pt;
            font-weight: bold;
            text-transform: uppercase;
        }
        .title span {
            font-size: 9pt;
            display: block;
            margin-top: 3px;
        }
        .intro {
            text-align: justify;
            margin-bottom: 10px;
            font-size: 9.5pt;
        }
        table.party {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
            font-size: 9.5pt;
        }
        table.party td {
            padding: 2px 4px;
            vertical-align: top;
        }
        table.party td.field-label {
            width: 22%;
        }
        table.party td.field-colon {
            width: 3%;
            text-align: center;
        }
        table.party td.field-val {
            width: 75%;
        }
        .prize-box {
            background-color: #f8f9fa;
            border: 1.5px solid #333;
            padding: 8px;
            text-align: center;
            font-size: 10.5pt;
            font-weight: bold;
            margin: 10px 0;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .closing {
            margin-top: 10px;
            font-size: 9.5pt;
            text-align: justify;
        }
        table.sign {
            width: 100%;
            margin-top: 16px;
            border-collapse: collapse;
            font-size: 9pt;
        }
        table.sign td {
            text-align: center;
            vertical-align: top;
            width: 50%;
            padding: 4px 10px;
        }
        .sign-space {
            height: 48px;
        }
        .name {
            font-weight: bold;
            text-decoration: underline;
        }
        .meterai-box {
            width: 85px;
            height: 38px;
            border: 1px dashed #666;
            margin: 4px auto;
            text-align: center;
            font-size: 7.5pt;
            color: #555;
            padding-top: 10px;
            line-height: 1.2;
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
                    <h2 style="margin: 3px 0; font-size: 11.5pt; font-weight: bold; text-transform: uppercase;">Badan Pendapatan Keuangan dan Aset Daerah (BPKAD)</h2>
                    <p style="margin: 1px 0; font-size: 8pt; color: #333;">Jl. Sriwijaya No. 44, Podosugih, Kec. Pekalongan Barat, Kota Pekalongan, Jawa Tengah 51111</p>
                    <p style="margin: 1px 0; font-size: 8.5pt; color: #111;">Bekerjasama dengan <strong>UPPD / SAMSAT KOTA PEKALONGAN</strong></p>
                </td>
                <td style="width: 15%;"></td>
            </tr>
        </table>
    </div>

    <div class="title">
        <h4>BERITA ACARA</h4>
        <h3>PENERIMAAN HADIAH GEBYAR PAJAK KENDARAAN BERMOTOR</h3>
        <h3>KOTA PEKALONGAN TAHUN {{ $eventYear ?? '2026' }}</h3>
        <span>Nomor: 900.1.13.1 / BAST-HADIAH / {{ $eventYear ?? '2026' }} / {{ str_pad($winner->id, 4, '0', STR_PAD_LEFT) }}</span>
    </div>

    <div class="intro">
        <p>Pada hari ini <strong>{{ $dateString }}</strong>, kami yang bertanda tangan di bawah ini:</p>
    </div>

    <table class="party">
        <tr>
            <td class="field-label">Nama</td>
            <td class="field-colon">:</td>
            <td class="field-val"><strong>Ir. ANITA HERU KUSUMORINI, M.Sc.</strong></td>
        </tr>
        <tr>
            <td class="field-label">Jabatan</td>
            <td class="field-colon">:</td>
            <td class="field-val">Kepala Badan Pendapatan Keuangan dan Aset Daerah Kota Pekalongan</td>
        </tr>
        <tr>
            <td class="field-label">NIP</td>
            <td class="field-colon">:</td>
            <td class="field-val">19650717 199203 2 014</td>
        </tr>
        <tr>
            <td colspan="3" style="padding-top: 4px; font-style: italic;">
                Bertindak untuk dan atas nama Pemerintah Kota Pekalongan, selanjutnya disebut <strong>PIHAK KESATU</strong>.
            </td>
        </tr>
    </table>

    <table class="party">
        <tr>
            <td class="field-label">Nama</td>
            <td class="field-colon">:</td>
            <td class="field-val"><strong>{{ $winner->nama_pemilik }}</strong></td>
        </tr>
        <tr>
            <td class="field-label">Nomor KTP / NIK</td>
            <td class="field-colon">:</td>
            <td class="field-val">{{ $winner->participant->nik ?? '...................................................' }}</td>
        </tr>
        <tr>
            <td class="field-label">Nomor Polisi (TNKB)</td>
            <td class="field-colon">:</td>
            <td class="field-val"><strong style="font-family: monospace;">{{ $winner->tnkb }}</strong></td>
        </tr>
        <tr>
            <td class="field-label">Alamat Sesuai STNK</td>
            <td class="field-colon">:</td>
            <td class="field-val">{{ $winner->alamat }}</td>
        </tr>
        <tr>
            <td colspan="3" style="padding-top: 4px; font-style: italic;">
                Selanjutnya disebut <strong>PIHAK KEDUA</strong>.
            </td>
        </tr>
    </table>

    <div class="intro">
        <p>PIHAK KEDUA dinyatakan sebagai Pemenang
            @if($winner->winner_type === 'cadangan_1')
                (Cadangan 1)
            @elseif($winner->winner_type === 'cadangan_2')
                (Cadangan 2)
            @else
                (Pemenang Utama)
            @endif
        dan telah melakukan serah terima barang hadiah <strong>Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ $eventYear ?? '2026' }}</strong> dari PIHAK KESATU kepada PIHAK KEDUA berupa:</p>
    </div>

    <div class="prize-box">
        HADIAH 1 UNIT: {{ strtoupper($winner->prize_name) }}
        @if($winner->unit_number && ($winner->prize?->total_quantity ?? 1) > 1)
            (UNIT {{ $winner->unit_number }})
        @endif
        <div style="font-size: 8.5pt; font-weight: normal; margin-top: 3px; color: #444;">
            STATUS: 
            @if($winner->winner_type === 'cadangan_1')
                CADANGAN 1
            @elseif($winner->winner_type === 'cadangan_2')
                CADANGAN 2
            @else
                PEMENANG UTAMA
            @endif
        </div>
    </div>

    <div class="closing">
        <p>Demikianlah Berita Acara Penerimaan Hadiah Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ $eventYear ?? '2026' }} dibuat dalam rangkap secukupnya untuk dipergunakan sebagaimana mestinya dan ditandatangani kedua belah pihak pada tanggal tersebut di atas.</p>
    </div>

    <table class="sign">
        <tr>
            <td>
                Yang Menerima:<br>
                <strong>PIHAK KEDUA</strong>
                <div class="meterai-box">Meterai<br>Rp10.000,-</div>
                <div class="name">{{ $winner->nama_pemilik }}</div>
            </td>
            <td>
                Yang Menyerahkan:<br>
                <strong>PIHAK PERTAMA</strong>
                <div class="sign-space"></div>
                <div class="name">Ir. ANITA HERU KUSUMORINI, M.Sc.</div>
                <div>NIP. 19650717 199203 2 014</div>
            </td>
        </tr>
        <tr>
            <td style="padding-top: 14px;">
                Saksi 1:
                <div class="sign-space" style="height: 40px;"></div>
                <div class="name">( ................................................... )</div>
            </td>
            <td style="padding-top: 14px;">
                Saksi 2:
                <div class="sign-space" style="height: 40px;"></div>
                <div class="name">( ................................................... )</div>
            </td>
        </tr>
    </table>

</body>
</html>
