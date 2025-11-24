import React from "react";

const StepRingkasanHarga = ({
  formData,
  hargaKendaraan,
  hargaPengiriman,
  hargaAsuransi,
  matchedPrice,
  kabupatenAsalName,
  kabupatenTujuanName,
  alamatAsal,
  alamatTujuan,
}) => {
  const total = formData.harga_final;
  const isServiceAvailable = matchedPrice !== null && hargaPengiriman > 0;

  const formatRupiah = (num) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num || 0);
  };

  // Jika service tidak tersedia
  if (!isServiceAvailable) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-red-200">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Layanan Belum Tersedia
          </h3>
          <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">
            Mohon maaf, untuk rute dari{" "}
            <span className="font-semibold text-blue-700">
              {kabupatenAsalName || "lokasi asal"}
            </span>{" "}
            ke{" "}
            <span className="font-semibold text-blue-700">
              {kabupatenTujuanName || "lokasi tujuan"}
            </span>{" "}
            belum tersedia.
          </p>
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg max-w-md mx-auto">
            <p className="text-xs text-gray-700">
              <span className="font-semibold text-blue-700">💡 Saran:</span>{" "}
              Coba rute lain atau hubungi customer service.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 md:p-6 rounded-xl shadow-lg border border-blue-100">
      {/* === HEADER TOTAL === */}
      <div className="text-center mb-5 pb-5 border-b border-blue-100">
        <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 bg-clip-text text-transparent mb-1">
          {formatRupiah(total)}
        </h2>
        <p className="text-gray-600 text-xs md:text-sm">
          Total Biaya Layanan Pengiriman
        </p>
      </div>

      {/* === SECTION DETAIL RUTE === */}
      <div className="mb-4">
        <div className="flex items-center mb-3">
          <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-2">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-gray-800">
            Detail Rute Pengiriman
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Asal */}
          <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-center mb-1.5">
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center mr-1.5">
                <span className="text-white text-xs font-bold">A</span>
              </div>
              <p className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                Lokasi Asal
              </p>
            </div>
            <p className="font-semibold text-gray-800 text-xs leading-relaxed">
              {alamatAsal || kabupatenAsalName || "-"}
            </p>
          </div>

          {/* Tujuan */}
          <div className="p-3 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border border-cyan-200">
            <div className="flex items-center mb-1.5">
              <div className="w-5 h-5 bg-cyan-600 rounded flex items-center justify-center mr-1.5">
                <span className="text-white text-xs font-bold">B</span>
              </div>
              <p className="text-xs font-bold text-cyan-800 uppercase tracking-wide">
                Lokasi Tujuan
              </p>
            </div>
            <p className="font-semibold text-gray-800 text-xs leading-relaxed">
              {alamatTujuan || kabupatenTujuanName || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* === SECTION DETAIL LAYANAN === */}
      <div className="mb-4 pb-4 border-b border-blue-100">
        <div className="flex items-center mb-3">
          <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-2">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-gray-800">Detail Layanan</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="flex justify-between items-center p-2.5 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg border border-slate-200">
            <span className="font-semibold text-gray-700 text-xs">
              Jenis Kendaraan
            </span>
            <span className="font-bold text-blue-700 text-sm">
              {matchedPrice?.vehicle_type_name || "-"}
            </span>
          </div>
          <div className="flex justify-between items-center p-2.5 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg border border-slate-200">
            <span className="font-semibold text-gray-700 text-xs">
              Jenis Pengiriman
            </span>
            <span className="font-bold text-blue-700 text-sm">
              {matchedPrice?.service_type_name || "-"}
            </span>
          </div>
        </div>
      </div>

      {/* === SECTION RINCIAN BIAYA === */}
      <div className="mb-3">
        <div className="flex items-center mb-3">
          <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-2">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-gray-800">Rincian Biaya</h3>
        </div>

        <div className="space-y-2.5">
          {/* Biaya Pengiriman */}
          <div className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 rounded-lg border border-blue-300">
            <div>
              <span className="font-semibold text-gray-800 text-xs">
                Biaya Pengiriman
              </span>
              <p className="text-xs text-gray-500">Tarif layanan towing</p>
            </div>
            <span className="font-bold text-blue-700 text-base">
              {formatRupiah(hargaPengiriman)}
            </span>
          </div>

          {/* Harga Kendaraan (Info saja) */}
          {formData.asuransi === "dengan" && formData.harga_kendaraan && (
            <div className="flex justify-between items-center p-3 bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-50 rounded-lg border border-indigo-200">
              <div>
                <span className="font-semibold text-gray-800 text-xs">
                  Nilai Kendaraan
                </span>
                <p className="text-xs text-gray-500">
                  Dasar perhitungan asuransi
                </p>
              </div>
              <span className="font-bold text-indigo-700 text-base">
                {formatRupiah(parseInt(formData.harga_kendaraan, 10))}
              </span>
            </div>
          )}

          {/* Biaya Asuransi */}
          {formData.asuransi === "dengan" && hargaAsuransi > 0 && (
            <div className="flex justify-between items-center p-3 bg-gradient-to-r from-cyan-50 via-cyan-100 to-cyan-50 rounded-lg border border-cyan-300">
              <div>
                <span className="font-semibold text-gray-800 text-xs">
                  Biaya Asuransi
                </span>
                <p className="text-xs text-gray-500">
                  0,2% dari nilai kendaraan
                </p>
              </div>
              <span className="font-bold text-cyan-700 text-base">
                {formatRupiah(hargaAsuransi)}
              </span>
            </div>
          )}
        </div>

        {/* Total Akhir */}
        <div className="mt-3 p-4 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-xl shadow-lg border border-blue-900">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-base font-bold text-white">
                Total Biaya
              </span>
              <p className="text-blue-100 text-xs">Biaya yang harus dibayar</p>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              {formatRupiah(total)}
            </span>
          </div>
        </div>
      </div>

      {/* === CATATAN === */}
      <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-600 rounded-lg">
        <div className="flex items-start">
          <svg
            className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="text-xs font-semibold text-gray-800 mb-0.5">
              Informasi Penting
            </p>
            <p className="text-xs text-gray-700 leading-relaxed">
              Total biaya adalah biaya pengiriman dan asuransi (jika dipilih).
              Nilai kendaraan hanya untuk perhitungan premi asuransi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepRingkasanHarga;
