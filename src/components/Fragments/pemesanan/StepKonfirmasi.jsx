// src/components/Fragments/StepKonfirmasi.jsx
import React from "react";
import { 
  MapPin, 
  Truck, 
  Shield, 
  User, 
  Phone, 
  Mail, 
  Home,
  FileText,
  DollarSign,
  CheckCircle
} from "lucide-react";

const StepKonfirmasi = ({
  formData,
  matchedPrice,
  kabupatenAsalName,
  kabupatenTujuanName,
  alamatAsal,
  alamatTujuan,
  vehicleLabel,
  serviceLabel,
}) => {
  const kendaraanText = vehicleLabel || formData.jenis_kendaraan || "-";
  const layananText = serviceLabel || formData.jenis_pengiriman || "-";

  return (
    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <h3 className="font-bold text-2xl md:text-3xl text-gray-800 mb-2">
          Konfirmasi Pemesanan
        </h3>
        <p className="text-gray-500 text-sm">
          Periksa kembali detail pemesanan sebelum melanjutkan
        </p>
      </div>

      {/* Ringkasan Layanan */}
      <div className="mb-6">
        <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <Truck className="w-5 h-5 text-blue-600" />
          Detail Layanan
        </h4>
        <div className="space-y-3 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
          {/* Rute */}
          <div className="flex justify-between items-start py-3 border-b border-blue-200">
            <span className="font-semibold text-gray-700 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              Rute
            </span>
            <span className="font-bold text-gray-900 text-right">
              {kabupatenAsalName || "-"} → {kabupatenTujuanName || "-"}
            </span>
          </div>

          {/* Alamat Detail */}
          <div className="py-3 border-b border-blue-200">
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-gray-700 text-sm">Alamat Asal:</span>
              <span className="text-sm text-gray-800 text-right max-w-xs">
                {alamatAsal || "-"}
              </span>
            </div>
            <div className="flex justify-between items-start">
              <span className="font-semibold text-gray-700 text-sm">Alamat Tujuan:</span>
              <span className="text-sm text-gray-800 text-right max-w-xs">
                {alamatTujuan || "-"}
              </span>
            </div>
          </div>

          {/* Jenis Kendaraan */}
          <div className="flex justify-between items-center py-3 border-b border-blue-200">
            <span className="font-semibold text-gray-700">Jenis Kendaraan</span>
            <span className="font-bold text-gray-900">{kendaraanText}</span>
          </div>

          {/* Jenis Layanan */}
          <div className="flex justify-between items-center py-3 border-b border-blue-200">
            <span className="font-semibold text-gray-700">Jenis Layanan</span>
            <span className="font-bold text-gray-900">{layananText}</span>
          </div>

          {/* Asuransi */}
          <div className="flex justify-between items-center py-3">
            <span className="font-semibold text-gray-700 flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              Asuransi
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-bold ${
                formData.asuransi === "dengan"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {formData.asuransi === "dengan"
                ? "Dengan Asuransi"
                : "Tanpa Asuransi"}
            </span>
          </div>

          {/* Nilai Kendaraan (jika pakai asuransi) */}
          {formData.asuransi === "dengan" && formData.harga_kendaraan && (
            <div className="flex justify-between items-center py-3 bg-green-50 -mx-6 px-6 rounded-b-xl border-t border-green-200">
              <span className="font-semibold text-gray-700">Nilai Kendaraan</span>
              <span className="font-bold text-green-700">
                Rp {parseInt(formData.harga_kendaraan, 10).toLocaleString("id-ID")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Informasi Pemesan */}
      <div className="mb-6">
        <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-purple-600" />
          Informasi Pemesan
        </h4>
        <div className="space-y-3 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
          <div className="flex items-center gap-3 py-2">
            <User className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <span className="text-xs text-gray-600 block">Nama</span>
              <span className="text-gray-900 font-semibold">
                {formData.nama_pemesan || "-"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-2 border-t border-purple-200">
            <Phone className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <span className="text-xs text-gray-600 block">Telepon</span>
              <span className="text-gray-900 font-semibold">
                {formData.telpon_pemesan || "-"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-2 border-t border-purple-200">
            <Mail className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <span className="text-xs text-gray-600 block">Email</span>
              <span className="text-gray-900 font-semibold break-all">
                {formData.email_pemesan || "-"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 py-2 border-t border-purple-200">
            <Home className="w-4 h-4 text-purple-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <span className="text-xs text-gray-600 block">Alamat</span>
              <span className="text-gray-900 font-semibold">
                {formData.alamat_pemesan || "-"}
              </span>
            </div>
          </div>

          {formData.catatan && (
            <div className="flex items-start gap-3 py-2 border-t border-purple-200">
              <FileText className="w-4 h-4 text-purple-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <span className="text-xs text-gray-600 block">Catatan</span>
                <span className="text-gray-900 font-semibold">
                  {formData.catatan}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rincian Biaya */}
      {matchedPrice && (
        <div className="mb-6">
          <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            Rincian Biaya
          </h4>
          <div className="space-y-2 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700">Biaya Dasar</span>
              <span className="font-semibold text-gray-900">
                Rp {Number(matchedPrice.base_price || 0).toLocaleString("id-ID")}
              </span>
            </div>

            {formData.asuransi === "dengan" && (
              <div className="flex justify-between items-center py-2 border-t border-green-200">
                <span className="text-gray-700 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  Premi Asuransi
                </span>
                <span className="font-semibold text-green-700">Termasuk</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Total Harga */}
      <div className="p-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-xl shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm font-semibold text-blue-100 uppercase tracking-wide">
              Total Estimasi
            </p>
            <p className="text-xs text-blue-200 mt-1">
              {formData.asuransi === "dengan" 
                ? "Sudah termasuk asuransi" 
                : "Tanpa asuransi"}
            </p>
          </div>
          <p className="text-3xl md:text-4xl font-bold text-white">
            Rp {Number(formData.harga_final || 0).toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {/* Info Notice */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-xs text-yellow-800">
          <strong>Catatan:</strong> Harga yang tertera adalah estimasi. Harga final dapat berubah
          berdasarkan kondisi di lapangan.
        </p>
      </div>
    </div>
  );
};

export default StepKonfirmasi;
