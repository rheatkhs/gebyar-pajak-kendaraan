<!DOCTYPE html>
<html lang="id">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Berita Acara Pengundian Hadiah - Gebyar Pajak Kendaraan Bermotor</title>
    <style>
        @page {
            margin: 1.2cm 1.5cm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #111;
            font-size: 9.5pt;
            line-height: 1.35;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
            margin-bottom: 14px;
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
            margin-bottom: 12px;
            font-size: 9pt;
        }
        table.data {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 8.5pt;
        }
        table.data th, table.data td {
            border: 1px solid #333;
            padding: 5px 6px;
        }
        table.data th {
            background-color: #f0f0f0;
            text-align: center;
            font-weight: bold;
        }
        .closing {
            margin-top: 14px;
            font-size: 9pt;
            text-align: justify;
        }
        table.sign {
            width: 100%;
            margin-top: 20px;
            border-collapse: collapse;
            font-size: 8.5pt;
        }
        table.sign td {
            text-align: center;
            vertical-align: top;
            padding: 0 5px;
        }
        .sign-space {
            height: 55px;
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
                    <h2 style="margin: 3px 0; font-size: 13pt; font-weight: bold; text-transform: uppercase;">Badan Pendapatan Daerah (Bapenda)</h2>
                    <p style="margin: 1px 0; font-size: 8pt; color: #333;">Jl. Sriwijaya No. 44, Podosugih, Kec. Pekalongan Barat, Kota Pekalongan, Jawa Tengah 51111</p>
                    <p style="margin: 1px 0; font-size: 8.5pt; color: #111;">Bekerjasama dengan <strong>UPPD / SAMSAT KOTA PEKALONGAN</strong></p>
                </td>
                <td style="width: 15%;"></td>
            </tr>
        </table>
    </div>

    <div class="title">
        <h4>BERITA ACARA</h4>
        <h3>PENGUNDIAN HADIAH GEBYAR PAJAK DAERAH</h3>
        <h3>KOTA PEKALONGAN TAHUN {{ date('Y') }}</h3>
        <span>Nomor: 900.1.13.1 / {{ date('Y') }} / {{ date('m') }}</span>
    </div>

    <div class="intro">
        <p>Pada hari ini <strong>{{ $eventDate }}</strong> bertempat di Kota Pekalongan, Pemerintah Kota Pekalongan melalui Badan Pendapatan Daerah Kota Pekalongan menyelenggarakan <strong>Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ date('Y') }}</strong>.</p>
        <p>Acara dilaksanakan sebagai bentuk apresiasi kepada masyarakat dalam mendukung pembangunan daerah melalui pembayaran Pajak Kendaraan Bermotor. Pada acara tersebut, telah dilakukan pengundian hadiah secara terbuka dan transparan menggunakan sistem komputasi acak berkeadilan berbasis <strong>CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)</strong> di hadapan Notaris dengan disaksikan oleh Petugas dari Dinsos P2KP dan Kepolisian yang dihadiri oleh Wali Kota Pekalongan, Ketua DPRD Kota Pekalongan, Pimpinan Bank Jateng Cabang Pekalongan, dan instansi terkait.</p>
        <p>Berdasarkan hasil pengundian yang telah disahkan secara legal oleh panitia dan disaksikan oleh dewan saksi resmi, berikut adalah daftar seluruh pemenang yang sah:</p>
    </div>

    <table class="data">
        <thead>
            <tr>
                <th style="width: 5%;">No</th>
                <th style="width: 24%;">Kategori / Hadiah</th>
                <th style="width: 18%;">Nomor Polisi (TNKB)</th>
                <th style="width: 23%;">Nama Pemilik</th>
                <th style="width: 30%;">Alamat Wajib Pajak</th>
            </tr>
        </thead>
        <tbody>
            @forelse($winners as $index => $w)
                <tr>
                    <td style="text-align: center;">{{ $index + 1 }}</td>
                    <td>
                        <strong>{{ $w->prize_name }}</strong>
                        @if($w->unit_number && ($w->prize?->total_quantity ?? 1) > 1)
                            <span style="font-size: 7.5pt; color: #444;">(Unit {{ $w->unit_number }})</span>
                        @endif
                        <br>
                        <span style="font-size: 7.5pt; color: #555;">
                            @if($w->winner_type === 'cadangan_1')
                                <strong>[CADANGAN 1]</strong>
                            @elseif($w->winner_type === 'cadangan_2')
                                <strong>[CADANGAN 2]</strong>
                            @else
                                <strong>[PEMENANG UTAMA]</strong>
                            @endif
                            ({{ strtoupper($w->prize_category) }})
                        </span>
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
        <p>Demikianlah berita acara pengundian gebyar pajak daerah ini dibuat dengan sebenarnya dan dapat dipergunakan sebagaimana mestinya.</p>
    </div>

    <table class="sign">
        <tr>
            <td colspan="3" style="text-align: right; padding-bottom: 5px; font-size: 9pt;">
                Pekalongan, {{ $eventDate }}
            </td>
        </tr>
        <tr>
            <td colspan="3" style="text-align: center; padding-bottom: 20px;">
                Kepala Badan Pendapatan Daerah<br>
                Kota Pekalongan
                <div class="sign-space"></div>
                <div class="name">Ir. ANITA HERU KUSUMORINI, M.Sc.</div>
                <div>NIP. 19650717 199203 2 014</div>
            </td>
        </tr>
        <tr>
            <td colspan="3" style="text-align: left; font-weight: bold; padding-bottom: 8px;">
                Saksi-Saksi:
            </td>
        </tr>
        <tr>
            <td style="width: 33.3%;">
                Notaris
                <div class="sign-space"></div>
                <div class="name">EDY SUPARNO, SH., M.Kn.</div>
            </td>
            <td style="width: 33.3%;">
                Saksi I (Dinsos P2KP)
                <div class="sign-space"></div>
                <div class="name">AHMAD HUSNI, S.Kom., M.Eng.</div>
            </td>
            <td style="width: 33.3%;">
                Saksi II (Kepolisian)
                <div class="sign-space"></div>
                <div class="name">AKP. SLAMET MUSTAMTO, S.H., M.H.</div>
            </td>
        </tr>
    </table>

</body>
</html>
