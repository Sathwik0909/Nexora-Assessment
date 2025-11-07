export default function ReceiptModal({ open, receipt, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl px-8 py-6 w-full max-w-md text-center animate-scaleIn">

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Receipt</h2>

        <div className="space-y-2 text-gray-700">
          <p><span className="font-medium">Name:</span> {receipt.name}</p>
          <p><span className="font-medium">Email:</span> {receipt.email}</p>
        </div>

        <div className="mt-6">
          <p className="text-lg text-gray-600">Total Paid</p>
          <p className="text-3xl font-extrabold text-green-600">₹{receipt.total}</p>
        </div>

        <p className="text-gray-500 mt-3 text-sm">
          {new Date(receipt.date).toLocaleString()}
        </p>

        {receipt.orderId && (
          <p className="text-gray-700 mt-1 text-sm">
            Order ID: <span className="font-semibold">{receipt.orderId}</span>
          </p>
        )}

        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-8 py-3 rounded-xl font-semibold transition-transform hover:scale-[1.03]"
        >
          Close
        </button>

      </div>
    </div>
  );
}
