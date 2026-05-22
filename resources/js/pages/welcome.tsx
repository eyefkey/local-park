import { type SharedData } from '@/types';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';

export default function Welcome() {
    const { auth, parkingCars } = usePage<SharedData & { parkingCars: any[] }>().props;
    const { data, setData, processing, reset, post, errors } = useForm({
        full_name: '',
        email: '',
        contact_number: '',
        plate_number: '',
        license_number: '',
    });

    // Use fetched data from backend
    const [submittedEntries, setSubmittedEntries] = useState(parkingCars || []);
    const [showAboutDropdown, setShowAboutDropdown] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const itemsPerPage = 5;

    // Pagination logic
    const totalPages = Math.ceil(submittedEntries.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = submittedEntries.slice(startIndex, endIndex);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowAboutDropdown(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    function submit(e: React.FormEvent) {
        e.preventDefault();
        
        // Submit to Laravel backend
        post(route('parking.store'), {
            preserveScroll: true,
            onSuccess: () => {
                // Add the form data to the submitted entries for immediate UI update
                const newEntry = {
                    id: submittedEntries.length + 1,
                    full_name: data.full_name,
                    email: data.email,
                    contact_number: data.contact_number,
                    plate_number: data.plate_number,
                    license_number: data.license_number,
                    submitted_at: new Date().toISOString()
                };
                
                setSubmittedEntries(prev => [...prev, newEntry]);
                setCurrentPage(1); // Reset to first page to show the new entry
                
                // Explicitly clear form data
                setData({
                    full_name: '',
                    email: '',
                    contact_number: '',
                    plate_number: '',
                    license_number: '',
                });
                
                // Also call reset for good measure
                reset();
            },
            onError: (errors) => {
                console.error('Submission failed:', errors);
            }
        });
    }

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] md:p-8 lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm md:max-w-2xl lg:max-w-4xl">
                    <nav className="flex items-center justify-center gap-4 md:gap-8">
                        {/* Home Link */}
                        <Link
                            href={route('home')}
                            className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                        >
                            Home
                        </Link>

                        {/* About Dropdown */}
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setShowAboutDropdown(!showAboutDropdown)}
                                className="inline-flex items-center gap-1 rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                            >
                                About
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            
                            {showAboutDropdown && (
                                <div className="absolute top-full left-0 mt-1 w-80 rounded-md border border-[#19140035] bg-white p-4 shadow-lg dark:border-[#3E3E3A] dark:bg-[#141414] z-50">
                                    <div className="space-y-3">
                                        <h3 className="font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">Local Parking Space System</h3>
                                        <div className="space-y-2 text-xs text-[#555] dark:text-[#9f9f9d]">
                                            <p>
                                                <strong>Purpose:</strong> A comprehensive parking management system designed for local communities and businesses.
                                            </p>
                                            <p>
                                                <strong>Features:</strong> Easy vehicle registration, real-time parking space monitoring, and automated visitor management.
                                            </p>
                                            <p>
                                                <strong>Benefits:</strong> Streamlined parking allocation, reduced congestion, and improved security for local parking facilities.
                                            </p>
                                            <p>
                                                <strong>How it works:</strong> Simply register your vehicle details using the form below, and our system will help manage your parking needs efficiently.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Auth Links */}
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href={route('login')}
                                className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Login
                            </Link>
                        )}
                    </nav>
                </header>
                <div className="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 md:grow lg:grow starting:opacity-0">
                    <main className="flex w-full max-w-[335px] flex-col md:max-w-3xl lg:max-w-7xl md:gap-6 lg:flex-row lg:gap-8 lg:items-start">
                        <div className="w-full rounded-md border border-[#19140020] bg-white p-6 shadow-sm dark:border-[#3E3E3A] dark:bg-[#141414] md:p-8 lg:max-w-md lg:flex-shrink-0">
                            <h1 className="mb-4 text-xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">Visitor / Vehicle Details</h1>
                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <label htmlFor="full_name" className="mb-1 block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Full Name</label>
                                    <input
                                        id="full_name"
                                        type="text"
                                        value={data.full_name}
                                        onChange={e => setData('full_name', e.target.value)}
                                        required
                                        className="block w-full rounded-sm border border-[#19140035] bg-transparent px-3 py-2 md:py-3 text-sm md:text-base text-[#1b1b18] outline-none placeholder:text-[#555] focus:border-[#19150180] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:placeholder:text-[#9f9f9d] dark:focus:border-[#62605b]"
                                        placeholder="Juan Dela Cruz"
                                    />
                                    {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name}</p>}
                                </div>
                                <div>
                                    <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        required
                                        className="block w-full rounded-sm border border-[#19140035] bg-transparent px-3 py-2 md:py-3 text-sm md:text-base text-[#1b1b18] outline-none placeholder:text-[#555] focus:border-[#19150180] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:placeholder:text-[#9f9f9d] dark:focus:border-[#62605b]"
                                        placeholder="you@example.com"
                                    />
                                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                                </div>
                                <div>
                                    <label htmlFor="contact_number" className="mb-1 block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Contact Number</label>
                                    <input
                                        id="contact_number"
                                        type="tel"
                                        value={data.contact_number}
                                        onChange={e => {
                                            const value = e.target.value;
                                            // Only allow numbers and limit to 11 digits
                                            const numbersOnly = value.replace(/\D/g, '').slice(0, 11);
                                            setData('contact_number', numbersOnly);
                                        }}
                                        required
                                        maxLength={11}
                                        pattern="[0-9]{11}"
                                        className="block w-full rounded-sm border border-[#19140035] bg-transparent px-3 py-2 md:py-3 text-sm md:text-base text-[#1b1b18] outline-none placeholder:text-[#555] focus:border-[#19150180] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:placeholder:text-[#9f9f9d] dark:focus:border-[#62605b]"
                                        placeholder="09171234567"
                                    />
                                    {errors.contact_number && <p className="mt-1 text-xs text-red-600">{errors.contact_number}</p>}
                                    <p className="mt-1 text-xs text-[#555] dark:text-[#9f9f9d]">
                                        Enter exactly 11 digits (e.g., 09171234567)
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="plate_number" className="mb-1 block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Plate Number</label>
                                    <input
                                        id="plate_number"
                                        type="text"
                                        value={data.plate_number}
                                        onChange={e => {
                                            const value = e.target.value.toUpperCase();
                                            // Limit to 7 characters
                                            const limitedValue = value.slice(0, 7);
                                            setData('plate_number', limitedValue);
                                        }}
                                        required
                                        maxLength={7}
                                        className="block w-full rounded-sm border border-[#19140035] bg-transparent px-3 py-2 md:py-3 text-sm md:text-base text-[#1b1b18] uppercase tracking-wide outline-none placeholder:text-[#555] focus:border-[#19150180] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:placeholder:text-[#9f9f9d] dark:focus:border-[#62605b]"
                                        placeholder="ABC1234"
                                    />
                                    {errors.plate_number && <p className="mt-1 text-xs text-red-600">{errors.plate_number}</p>}
                                    <p className="mt-1 text-xs text-[#555] dark:text-[#9f9f9d]">
                                        Maximum 7 characters (e.g., ABC1234)
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="license_number" className="mb-1 block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">License Number</label>
                                    <input
                                        id="license_number"
                                        type="text"
                                        value={data.license_number}
                                        onChange={e => setData('license_number', e.target.value.toUpperCase())}
                                        required
                                        className="block w-full rounded-sm border border-[#19140035] bg-transparent px-3 py-2 md:py-3 text-sm md:text-base text-[#1b1b18] uppercase tracking-wide outline-none placeholder:text-[#555] focus:border-[#19150180] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:placeholder:text-[#9f9f9d] dark:focus:border-[#62605b]"
                                        placeholder="D01-23-456789"
                                    />
                                    {errors.license_number && <p className="mt-1 text-xs text-red-600">{errors.license_number}</p>}
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex w-full items-center justify-center rounded-sm bg-[#1b1b18] px-4 py-2.5 md:py-3 text-sm md:text-base font-medium text-white transition-colors hover:bg-[#34342f] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#EDEDEC] dark:text-[#0a0a0a] dark:hover:bg-[#c9c9c8]"
                                    >
                                        {processing ? 'Submitting...' : 'Submit'}
                                    </button>
                                </div>
                            </form>
                            
                        </div>

                        {/* Parking Requests Table */}
                        <div className="w-full rounded-md border border-[#19140020] bg-white p-6 shadow-sm dark:border-[#3E3E3A] dark:bg-[#141414] md:p-8 lg:flex-1 mt-6 md:mt-0 lg:mt-0">
                            <h2 className="mb-4 text-xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">Submitted Parking Requests</h2>
                            <div className="overflow-x-auto -mx-2 md:mx-0">
                                <table className="w-full text-sm min-w-[600px] md:min-w-0">
                                    <thead>
                                        <tr className="border-b border-[#19140020] dark:border-[#3E3E3A]">
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Name</th>
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Email</th>
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Plate #</th>
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Status</th>
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Submitted</th>
                                            <th className="text-left py-3 px-2 font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentData.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="py-8 px-2 text-center text-[#555] dark:text-[#9f9f9d]">
                                                    {submittedEntries.length === 0
                                                        ? "No parking requests submitted yet. Submit the form to see entries here."
                                                        : "No entries found on this page."
                                                    }
                                                </td>
                                            </tr>
                                        ) : (
                                            currentData.map((entry) => (
                                                <tr key={entry.id} className="border-b border-[#19140010] dark:border-[#3E3E3A40] hover:bg-[#19140008] dark:hover:bg-[#3E3E3A20]">
                                                    <td className="py-3 px-2 text-[#1b1b18] dark:text-[#EDEDEC]">{entry.full_name}</td>
                                                    <td className="py-3 px-2 text-xs text-[#1b1b18] dark:text-[#EDEDEC]">{entry.email}</td>
                                                    <td className="py-3 px-2 text-xs uppercase">
                                                        <span className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium dark:bg-green-900 dark:text-green-300">
                                                            ENCRYPTED
                                                        </span>
                                                    </td>
                                                    <td className="py-3 px-2 text-xs">
                                                        {entry.status === 'parked' && (
                                                            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium dark:bg-blue-900 dark:text-blue-300">
                                                                Parked
                                                            </span>
                                                        )}
                                                        {entry.status === 'release_requested' && (
                                                            <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium dark:bg-yellow-900 dark:text-yellow-300">
                                                                Release Requested
                                                            </span>
                                                        )}
                                                        {entry.status === 'released' && (
                                                            <span className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium dark:bg-green-900 dark:text-green-300">
                                                                Released
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="py-3 px-2 text-xs text-[#555] dark:text-[#9f9f9d]">
                                                        {new Date(entry.created_at || entry.submitted_at).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        {entry.status === 'parked' && (
                                                            <button
                                                                onClick={() => {
                                                                    if (confirm('Request release for this vehicle?')) {
                                                                        router.post(route('parking.requestRelease', entry.id), {}, {
                                                                            preserveScroll: true,
                                                                            onSuccess: () => {
                                                                                // Update local state
                                                                                setSubmittedEntries(prev =>
                                                                                    prev.map(e =>
                                                                                        e.id === entry.id
                                                                                            ? { ...e, status: 'release_requested' }
                                                                                            : e
                                                                                    )
                                                                                );
                                                                            }
                                                                        });
                                                                    }
                                                                }}
                                                                className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
                                                            >
                                                                Request Release
                                                            </button>
                                                        )}
                                                        {entry.status === 'release_requested' && (
                                                            <span className="text-xs text-[#555] dark:text-[#9f9f9d] italic">Pending approval</span>
                                                        )}
                                                        {entry.status === 'released' && (
                                                            <span className="text-xs text-green-600 dark:text-green-400 font-medium">✓ Approved</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
                                    <div className="text-sm text-[#555] dark:text-[#9f9f9d] order-2 md:order-1">
                                        Showing {startIndex + 1}-{Math.min(endIndex, submittedEntries.length)} of {submittedEntries.length} entries
                                    </div>
                                    <div className="flex items-center gap-2 order-1 md:order-2">
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                            disabled={currentPage === 1}
                                            className="px-3 py-1 text-sm text-[#1b1b18] border border-[#19140035] rounded hover:bg-[#19140008] disabled:opacity-50 disabled:cursor-not-allowed dark:text-[#EDEDEC] dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]"
                                        >
                                            Previous
                                        </button>

                                        {/* Page numbers */}
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                            <button
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`px-3 py-1 text-sm rounded ${
                                                    currentPage === page
                                                        ? 'bg-[#1b1b18] text-white dark:bg-[#EDEDEC] dark:text-[#0a0a0a]'
                                                        : 'text-[#1b1b18] border border-[#19140035] hover:bg-[#19140008] dark:text-[#EDEDEC] dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]'
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        ))}

                                        <button
                                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                            disabled={currentPage === totalPages}
                                            className="px-3 py-1 text-sm text-[#1b1b18] border border-[#19140035] rounded hover:bg-[#19140008] disabled:opacity-50 disabled:cursor-not-allowed dark:text-[#EDEDEC] dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}

                            <p className="mt-4 text-xs text-[#555] dark:text-[#9f9f9d]">
                                <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                Contact numbers, plate numbers, and license numbers are encrypted for security and privacy protection.
                            </p>
                        </div>
                    </main>
                </div>
                <div className="hidden h-14.5 lg:block"></div>
            </div>
        </>
    );
}
