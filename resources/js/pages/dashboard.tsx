import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface ParkingCar {
    id: number;
    full_name: string;
    email: string;
    contact_number: string;
    plate_number: string;
    license_number: string;
    created_at: string;
    updated_at: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'List',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    const { parkingCars: initialData, flash } = usePage<SharedData & { 
        parkingCars: ParkingCar[], 
        flash: { success?: string, error?: string } 
    }>().props;
    const [parkingCars, setParkingCars] = useState<ParkingCar[]>(initialData || []);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [showConfirmDelete, setShowConfirmDelete] = useState<number | null>(null);
    const itemsPerPage = 5;

    const { data, setData, put, processing, reset, errors } = useForm({
        full_name: '',
        email: '',
        contact_number: '',
        plate_number: '',
        license_number: '',
    });

    // Filter data based on search term
    const filteredData = parkingCars.filter(car => 
        car.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.contact_number.includes(searchTerm) ||
        car.plate_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.license_number.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = filteredData.slice(startIndex, endIndex);

    // Reset to first page when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const handleEdit = (car: ParkingCar) => {
        console.log('Editing car:', car);
        setEditingId(car.id);
        setData({
            full_name: car.full_name,
            email: car.email,
            contact_number: car.contact_number,
            plate_number: car.plate_number,
            license_number: car.license_number,
        });
    };

    const handleSave = (id: number) => {
        console.log('Attempting to save:', { id, data });
        put(route('parking.update', id), {
            preserveScroll: true,
            onSuccess: (page) => {
                console.log('Update successful:', page);
                setEditingId(null);
                reset();
                // Update local state immediately
                setParkingCars(prevCars => 
                    prevCars.map(car => 
                        car.id === id 
                            ? { ...car, ...data, plate_number: data.plate_number.toUpperCase(), license_number: data.license_number.toUpperCase() }
                            : car
                    )
                );
            },
            onError: (errors) => {
                console.error('Update failed:', errors);
            }
        });
    };

    const handleDelete = (id: number) => {
        router.delete(route('parking.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {
                setShowConfirmDelete(null);
                // Update local state
                setParkingCars(prev => prev.filter(car => car.id !== id));
            },
            onError: (errors) => {
                console.error('Delete failed:', errors);
            }
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        reset();
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
                {/* Flash Messages */}
                {flash?.success && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative dark:bg-green-900/20 dark:border-green-900 dark:text-green-400">
                        <span className="block sm:inline">{flash.success}</span>
                    </div>
                )}
                {flash?.error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative dark:bg-red-900/20 dark:border-red-900 dark:text-red-400">
                        <span className="block sm:inline">{flash.error}</span>
                    </div>
                )}

                <div className="w-full rounded-md border border-[#19140020] bg-white p-6 shadow-sm dark:border-[#3E3E3A] dark:bg-[#141414]">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-semibold">Parking Management</h1>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search by name, email, plate, license..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-80 rounded-sm border border-[#19140035] bg-transparent px-3 py-2 pl-10 text-sm outline-none focus:border-[#19150180] dark:border-[#3E3E3A] dark:focus:border-[#62605b]"
                                />
                                <svg className="absolute left-3 top-2.5 h-4 w-4 text-[#555] dark:text-[#9f9f9d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <span className="text-sm text-[#555] dark:text-[#9f9f9d]">
                                {filteredData.length} of {parkingCars.length} entries
                            </span>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-[#19140020] dark:border-[#3E3E3A]">
                                    <th className="text-left py-3 px-2 font-medium">Name</th>
                                    <th className="text-left py-3 px-2 font-medium">Email</th>
                                    <th className="text-left py-3 px-2 font-medium">Contact</th>
                                    <th className="text-left py-3 px-2 font-medium">Plate #</th>
                                    <th className="text-left py-3 px-2 font-medium">License #</th>
                                    <th className="text-left py-3 px-2 font-medium">Status</th>
                                    <th className="text-left py-3 px-2 font-medium">Created</th>
                                    <th className="text-left py-3 px-2 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentData.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="py-8 px-2 text-center text-[#555] dark:text-[#9f9f9d]">
                                            {searchTerm ? 'No results found for your search.' : 'No parking registrations found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    currentData.map((car) => (
                                        <tr key={car.id} className="border-b border-[#19140010] dark:border-[#3E3E3A40] hover:bg-[#19140008] dark:hover:bg-[#3E3E3A20]">
                                            {editingId === car.id ? (
                                                // Edit mode
                                                <>
                                                    <td className="py-3 px-2">
                                                        <input
                                                            type="text"
                                                            value={data.full_name}
                                                            onChange={(e) => setData('full_name', e.target.value)}
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                        />
                                                        {errors.full_name && <span className="text-xs text-red-500">{errors.full_name}</span>}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <input
                                                            type="email"
                                                            value={data.email}
                                                            onChange={(e) => setData('email', e.target.value)}
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                        />
                                                        {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <input
                                                            type="tel"
                                                            value={data.contact_number}
                                                            onChange={(e) => {
                                                                const value = e.target.value;
                                                                // Only allow numbers and limit to 11 digits
                                                                const numbersOnly = value.replace(/\D/g, '').slice(0, 11);
                                                                setData('contact_number', numbersOnly);
                                                            }}
                                                            maxLength={11}
                                                            pattern="[0-9]{11}"
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                            placeholder="09171234567"
                                                        />
                                                        {errors.contact_number && <span className="text-xs text-red-500">{errors.contact_number}</span>}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <input
                                                            type="text"
                                                            value={data.plate_number}
                                                            onChange={(e) => {
                                                                const value = e.target.value.toUpperCase();
                                                                // Limit to 7 characters
                                                                const limitedValue = value.slice(0, 7);
                                                                setData('plate_number', limitedValue);
                                                            }}
                                                            maxLength={7}
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs uppercase font-mono dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                            placeholder="ABC1234"
                                                        />
                                                        {errors.plate_number && <span className="text-xs text-red-500">{errors.plate_number}</span>}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <input
                                                            type="text"
                                                            value={data.license_number}
                                                            onChange={(e) => setData('license_number', e.target.value.toUpperCase())}
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs uppercase font-mono dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                        />
                                                        {errors.license_number && <span className="text-xs text-red-500">{errors.license_number}</span>}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <select
                                                            value={data.status || 'parked'}
                                                            onChange={(e) => setData('status', e.target.value)}
                                                            className="w-full rounded border border-[#19140035] px-2 py-1 text-xs dark:border-[#3E3E3A] dark:bg-[#141414]"
                                                        >
                                                            <option value="parked">Parked</option>
                                                            <option value="release_requested">Release Requested</option>
                                                            <option value="released">Released</option>
                                                        </select>
                                                    </td>
                                                    <td className="py-3 px-2 text-xs text-[#555] dark:text-[#9f9f9d]">
                                                        {new Date(car.created_at).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => handleSave(car.id)}
                                                                disabled={processing}
                                                                className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                                                            >
                                                                {processing ? 'Saving...' : 'Save'}
                                                            </button>
                                                            <button
                                                                onClick={handleCancel}
                                                                className="px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            ) : (
                                                // View mode
                                                <>
                                                    <td className="py-3 px-2">{car.full_name}</td>
                                                    <td className="py-3 px-2 text-xs">{car.email}</td>
                                                    <td className="py-3 px-2 text-xs">{car.contact_number}</td>
                                                    <td className="py-3 px-2 font-mono text-xs uppercase">{car.plate_number}</td>
                                                    <td className="py-3 px-2 font-mono text-xs uppercase">{car.license_number}</td>
                                                    <td className="py-3 px-2 text-xs">
                                                        {car.status === 'parked' && (
                                                            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium dark:bg-blue-900 dark:text-blue-300">
                                                                Parked
                                                            </span>
                                                        )}
                                                        {car.status === 'release_requested' && (
                                                            <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium dark:bg-yellow-900 dark:text-yellow-300">
                                                                Release Requested
                                                            </span>
                                                        )}
                                                        {car.status === 'released' && (
                                                            <span className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium dark:bg-green-900 dark:text-green-300">
                                                                Released
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="py-3 px-2 text-xs text-[#555] dark:text-[#9f9f9d]">
                                                        {new Date(car.created_at).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </td>
                                                    <td className="py-3 px-2">
                                                        <div className="flex gap-2 flex-wrap">
                                                            {car.status === 'release_requested' && (
                                                                <button
                                                                    onClick={() => {
                                                                        if (confirm('Approve release for ' + car.full_name + '?')) {
                                                                            router.post(route('parking.approveRelease', car.id), {}, {
                                                                                preserveScroll: true,
                                                                                onSuccess: () => {
                                                                                    setParkingCars(prev =>
                                                                                        prev.map(c =>
                                                                                            c.id === car.id
                                                                                                ? { ...c, status: 'released' }
                                                                                                : c
                                                                                        )
                                                                                    );
                                                                                }
                                                                            });
                                                                        }
                                                                    }}
                                                                    className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                                                                >
                                                                    Approve Release
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => handleEdit(car)}
                                                                className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => setShowConfirmDelete(car.id)}
                                                                className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between mt-6">
                            <div className="text-sm text-[#555] dark:text-[#9f9f9d]">
                                Showing {startIndex + 1}-{Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1 text-sm border border-[#19140035] rounded hover:bg-[#19140008] disabled:opacity-50 disabled:cursor-not-allowed dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]"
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
                                                : 'border border-[#19140035] hover:bg-[#19140008] dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}
                                
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-1 text-sm border border-[#19140035] rounded hover:bg-[#19140008] disabled:opacity-50 disabled:cursor-not-allowed dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Delete Confirmation Modal */}
                {showConfirmDelete && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-[#141414] p-6 rounded-lg border border-[#19140020] dark:border-[#3E3E3A] max-w-md w-full mx-4">
                            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
                            <p className="text-sm text-[#555] dark:text-[#9f9f9d] mb-6">
                                Are you sure you want to delete this parking registration? This action cannot be undone.
                            </p>
                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => setShowConfirmDelete(null)}
                                    className="px-4 py-2 text-sm border border-[#19140035] rounded hover:bg-[#19140008] dark:border-[#3E3E3A] dark:hover:bg-[#3E3E3A20]"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleDelete(showConfirmDelete)}
                                    className="px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
