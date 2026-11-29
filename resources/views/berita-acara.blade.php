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
        .title h3 {
            margin: 2px 0;
            font-size: 12pt;
            font-weight: bold;
            text-transform: uppercase;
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
            margin: 12px 0;
            font-size: 9.5pt;
            page-break-inside: auto;
        }
        table.data thead {
            display: table-header-group;
        }
        table.data tr {
            page-break-inside: avoid;
            page-break-after: auto;
        }
        table.data th, table.data td {
            border: 1px solid #000;
            padding: 5px 6px;
        }
        table.data th {
            background-color: #f2f2f2;
            text-align: center;
            font-weight: bold;
        }
        .closing-sign-wrapper {
            page-break-inside: avoid;
            margin-top: 16px;
        }
        .signature-table {
            width: 100%;
            margin-top: 16px;
            border-collapse: collapse;
            font-size: 9.5pt;
            page-break-inside: avoid;
        }
        .signature-table td {
            text-align: center;
            vertical-align: top;
            padding: 6px 4px;
        }
        .sign-space {
            height: 60px;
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
            table.data thead {
                display: table-header-group;
            }
            table.data tr {
                page-break-inside: avoid;
            }
            .closing-sign-wrapper {
                page-break-inside: avoid;
            }
            .signature-table {
                page-break-inside: avoid;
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
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="width: 15%; text-align: left; vertical-align: middle;">
                    <img src="{{ asset('images/logo-pekalongan.png') }}" style="width: 65px; height: auto;" />
                </td>
                <td style="width: 70%; text-align: center; vertical-align: middle;">
                    <h3>Pemerintah Kota Pekalongan</h3>
                    <h2>Badan Pendapatan Daerah (Bapenda)</h2>
                    <p>Jl. Sriwijaya No. 44, Podosugih, Kec. Pekalongan Barat, Kota Pekalongan, Jawa Tengah 51111</p>
                    <p>Bekerjasama dengan <strong>UPPD / SAMSAT KOTA PEKALONGAN</strong></p>
                </td>
                <td style="width: 15%;"></td>
            </tr>
        </table>
    </div>

    <div class="title">
        <h4>BERITA ACARA</h4>
        <h3>PENGUNDIAN HADIAH GEBYAR PAJAK DAERAH</h3>
        <h3>KOTA PEKALONGAN TAHUN {{ $eventYear ?? '2026' }}</h3>
        <span>Nomor: 900.1.13.1 / {{ $eventYear ?? '2026' }} / {{ $eventMonth ?? '12' }}</span>
    </div>

    <div class="content">
        <p>Pada hari ini <strong>{{ $eventDate }}</strong> bertempat di Kota Pekalongan, Pemerintah Kota Pekalongan melalui Badan Pendapatan Daerah Kota Pekalongan menyelenggarakan <strong>Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun {{ $eventYear ?? '2026' }}</strong>.</p>
        <p>Acara dilaksanakan sebagai bentuk apresiasi kepada masyarakat dalam mendukung pembangunan daerah melalui pembayaran Pajak Kendaraan Bermotor. Pada acara tersebut, telah dilakukan pengundian hadiah secara terbuka dan transparan di hadapan Notaris dengan disaksikan oleh Petugas dari Dinsos P2KP dan Kepolisian yang dihadiri oleh Wali Kota Pekalongan, Ketua DPRD Kota Pekalongan, Pimpinan Bank Jateng Cabang Pekalongan, dan instansi terkait.</p>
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
                            <span style="font-size: 9pt; font-weight: normal; color: #444;">(Unit {{ $w->unit_number }})</span>
                        @endif
                        <br>
                        <small style="color: #444;">
                            @if($w->winner_type === 'cadangan_1')
                                <strong>[CADANGAN 1]</strong>
                            @elseif($w->winner_type === 'cadangan_2')
                                <strong>[CADANGAN 2]</strong>
                            @else
                                <strong>[PEMENANG UTAMA]</strong>
                            @endif
                            ({{ strtoupper($w->prize_category) }})
                        </small>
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

    <div class="closing-sign-wrapper">
        <div class="content">
            <p>Demikianlah berita acara pengundian gebyar pajak daerah ini dibuat dengan sebenarnya dan dapat dipergunakan sebagaimana mestinya.</p>
        </div>

        <table class="signature-table">
            <tr>
                <td colspan="3" style="text-align: right; padding-bottom: 8px; font-size: 11pt;">
                    Pekalongan, {{ $eventDateShort ?? '3 Desember 2026' }}
                </td>
            </tr>
            <tr>
                <td colspan="3" style="text-align: center; padding-bottom: 24px;">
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
    </div>

</body>
</html>
