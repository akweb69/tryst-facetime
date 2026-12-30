import { useState, useEffect, useMemo, useCallback } from "react";

const SeeData = () => {
    const base_url = "https://logs-wp.unicdropex.com";
    const apiendpoint = "/tryfaceapi_4_shihab_api";

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    // Toast State
    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    // Delete Modal State
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });
    const [isDeleting, setIsDeleting] = useState(false);

    // Auto-dismiss toast after 3 seconds
    useEffect(() => {
        if (toast.show) {
            const timer = setTimeout(() => {
                setToast((prev) => ({ ...prev, show: false }));
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [toast.show]);

    const showToast = useCallback((message, type = "success") => {
        setToast({ show: true, message, type });
    }, []);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${base_url}${apiendpoint}`);
            if (!response.ok) {
                throw new Error("Failed to fetch data from the server");
            }
            const result = await response.json();
            setData(Array.isArray(result) ? result : result.data || []);
        } catch (err) {
            setError(err.message || "Something went wrong");
            showToast(err.message || "Failed to fetch data", "error");
        } finally {
            setLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        let cancelled = false;
        const loadInitialData = async () => {
            try {
                const response = await fetch(`${base_url}${apiendpoint}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch data from the server");
                }
                const result = await response.json();
                if (!cancelled) {
                    setData(Array.isArray(result) ? result : result.data || []);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || "Something went wrong");
                    showToast(err.message || "Failed to fetch data", "error");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };
        loadInitialData();
        return () => {
            cancelled = true;
        };
    }, [showToast]);

    const openDeleteModal = (id) => {
        setDeleteModal({ isOpen: true, id });
    };

    const closeDeleteModal = () => {
        if (!isDeleting) {
            setDeleteModal({ isOpen: false, id: null });
        }
    };

    const executeDelete = async () => {
        if (!deleteModal.id) return;

        setIsDeleting(true);
        try {
            const response = await fetch(`${base_url}/tryfaceapi_4_shihab_api/${deleteModal.id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                showToast("Record deleted successfully", "success");
                closeDeleteModal();
                fetchData(); // Refresh the data after successful deletion
            } else {
                showToast("Failed to delete record. Please try again.", "error");
            }
        } catch (error) {
            console.error("Error deleting record:", error);
            showToast("An error occurred while deleting.", "error");
        } finally {
            setIsDeleting(false);
        }
    };

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const email = (item.email || item.userEmail || "").toLowerCase();
            const code = (item.verificationCode || item.code || "").toLowerCase();
            const query = searchTerm.toLowerCase();
            return email.includes(query) || code.includes(query);
        });
    }, [data, searchTerm]);

    return (
        <div className="min-h-screen bg-white text-slate-800 p-4 sm:p-8 font-sans relative">

            {/* Custom Toast Notification */}
            {toast.show && (
                <div className={`fixed top-4 right-4 z-50 flex items-center w-full max-w-sm p-4 rounded-lg shadow-lg border transition-all duration-300 transform translate-x-0 ${toast.type === "success"
                    ? "bg-green-50 text-green-800 border-green-200"
                    : "bg-red-50 text-red-800 border-red-200"
                    }`}>
                    <div className={`inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg ${toast.type === "success" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-500"
                        }`}>
                        {toast.type === "success" ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        ) : (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                        )}
                    </div>
                    <div className="ml-3 text-sm font-medium">{toast.message}</div>
                    <button
                        onClick={() => setToast((prev) => ({ ...prev, show: false }))}
                        className="ml-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 inline-flex h-8 w-8 hover:bg-opacity-20 hover:bg-gray-900"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </button>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteModal.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 transform transition-all scale-100">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-center text-slate-900 mb-2">Delete Record?</h3>
                        <p className="text-center text-slate-500 mb-6">
                            Are you sure you want to delete this record? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={closeDeleteModal}
                                disabled={isDeleting}
                                className="flex-1 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={executeDelete}
                                disabled={isDeleting}
                                className="flex-1 px-4 py-2.5 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isDeleting ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Deleting...
                                    </>
                                ) : (
                                    "Yes, Delete"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-300 pb-6">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                            Captured Credentials
                        </h1>
                        <p className="text-lg text-slate-500 mt-2">
                            Real-time monitoring and log history
                        </p>
                    </div>

                    <button
                        onClick={fetchData}
                        disabled={loading}
                        className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white text-base font-medium rounded-lg border border-slate-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
                    >
                        <svg
                            className={`w-5 h-5 mr-2 ${loading ? "animate-spin" : ""}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                        </svg>
                        {loading ? "Refreshing..." : "Refresh Data"}
                    </button>
                </div>

                {/* Search Bar */}
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <svg
                            className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search by email or code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-base text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                        />
                    </div>
                    <div className="flex items-center text-base font-medium text-slate-600 bg-slate-50 px-4 py-3 rounded-lg border border-slate-200">
                        Total Records: <span className="ml-2 text-slate-900 font-bold text-lg">{filteredData.length}</span>
                    </div>
                </div>

                {/* Main Content Area */}
                {loading && data.length === 0 ? (
                    <div className="flex flex-col justify-center items-center py-20 border border-slate-200 rounded-xl bg-slate-50">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-slate-900"></div>
                        <p className="text-slate-600 text-lg mt-4 font-medium">Fetching latest logs...</p>
                    </div>
                ) : error && data.length === 0 ? (
                    <div className="border border-red-200 rounded-xl p-8 text-center text-red-800 bg-red-50">
                        <p className="font-semibold text-xl mb-2">Error Loading Data</p>
                        <p className="text-base text-red-600 mb-4">{error}</p>
                        <button
                            onClick={fetchData}
                            className="px-6 py-3 bg-red-600 text-white rounded-lg text-base font-medium border border-red-600 hover:bg-red-700 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredData.length === 0 ? (
                    <div className="border border-slate-200 rounded-xl p-12 text-center text-slate-500 bg-slate-50">
                        <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-xl font-semibold text-slate-700">No records found</p>
                        <p className="text-base text-slate-400 mt-2">Try adjusting your search criteria</p>
                    </div>
                ) : (
                    /* Responsive Table Format */
                    <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">#</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">User Email</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">Password</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">Verification Code</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">Date</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide border-r border-slate-200">Time</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wide text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredData.map((item, index) => (
                                    <tr key={item._id || item.id || index} className="bg-white hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-500 font-mono border-r border-slate-100">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900 border-r border-slate-100">
                                            {item.email || item.userEmail || "N/A"}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-mono text-slate-800 border-r border-slate-100">
                                            {item.password || "N/A"}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-mono font-semibold text-slate-900 border-r border-slate-100">
                                            {item.verificationCode || item.code || "N/A"}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 border-r border-slate-100">
                                            {item.date || "N/A"}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 border-r border-slate-100">
                                            {item.time || "N/A"}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-center">
                                            <button
                                                onClick={() => openDeleteModal(item._id)}
                                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 hover:text-red-700 transition-colors duration-200 border border-red-200"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SeeData;