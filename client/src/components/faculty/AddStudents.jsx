import React, { useMemo, useRef, useState, useEffect } from 'react';
import { ArrowLeft, FileSpreadsheet, AlertCircle, CheckCircle2, UploadCloud, Trash2 } from 'lucide-react';
import AnimatedBackground from '../logins/AnimatedBackground';
import { useToast } from '../dashboards/ToastProvider';
import { useNavigate } from "react-router-dom";
import Sidebar from './FacultySidebar.jsx';
import apiFetch from '../../api';

const sampleCsv = 'Name,Email,Phone\nJane Doe,jane.doe@university.edu,9876543210\nJohn Smith,john.smith@university.edu,9123456780';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseCsv(text) {
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length === 0) return { headers: [], rows: [] };
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(line => line.split(',').map(v => v.trim()));
    return { headers, rows };
}

const AddStudents = () => {

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();



    useEffect(() => {
        apiFetch('/check-session', {
            method: 'GET'
        })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isFaculty && data.sessionData.userType === 'faculty') {
                    setIsAuthenticated(true);
                } else {
                    navigate('/faculty-login'); // redirect if no session
                }
            })
            .catch(() => navigate('/faculty-login')) // redirect on error too
            .finally(() => setLoading(false));
    }, [navigate]);



    const fileInputRef = useRef(null);
    const { showToast = () => { } } = useToast() || {};

    const [fileName, setFileName] = useState('');
    const [csvText, setCsvText] = useState('');
    const [parsed, setParsed] = useState({ headers: [], rows: [] });
    const [validRows, setValidRows] = useState([]);
    const [invalidRows, setInvalidRows] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const requiredHeaders = useMemo(() => ['Name', 'Email', 'Phone'], []);

    const handleFilePick = () => fileInputRef.current?.click();

    const resetAll = () => {
        setFileName('');
        setCsvText('');
        setParsed({ headers: [], rows: [] });
        setValidRows([]);
        setInvalidRows([]);
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.csv')) {
            showToast('Please upload a .csv file', 'error');
            return;
        }
        setFileName(file.name);
        const text = await file.text();
        setCsvText(text);
        processCsv(text);
    };

    const processCsv = (text) => {
        const { headers, rows } = parseCsv(text);
        setParsed({ headers, rows });

        const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
        if (missingHeaders.length) {
            showToast(`Missing headers: ${missingHeaders.join(', ')}`, 'error');
            setValidRows([]);
            setInvalidRows(rows.map((r, idx) => ({ index: idx + 2, issues: ['Missing required headers'], data: r })));
            return;
        }

        const nameIdx = headers.indexOf('Name');
        const emailIdx = headers.indexOf('Email');
        const phoneIdx = headers.indexOf('Phone');

        const valid = [];
        const invalid = [];
        rows.forEach((r, i) => {
            const rowNum = i + 2; // header is line 1
            const name = r[nameIdx] || '';
            const email = r[emailIdx] || '';
            const phone = r[phoneIdx] || '';

            const issues = [];
            if (!name) issues.push('Name required');
            if (!email || !emailRegex.test(email)) issues.push('Valid email required');
            if (!phone || phone.replace(/\D/g, '').length < 8) issues.push('Valid phone required');

            if (issues.length) {
                invalid.push({ index: rowNum, issues, data: { name, email, phone } });
            } else {
                valid.push({ name, email, phone });
            }
        });
        setValidRows(valid);
        setInvalidRows(invalid);
    };

    const handleUseSample = () => {
        setFileName('sample.csv');
        setCsvText(sampleCsv);
        processCsv(sampleCsv);
    };

    const handleSubmit = async () => {
        if (!validRows.length) {
            showToast('No valid rows to register', 'error');
            return;
        }
        setIsSubmitting(true);
        try {
            const response = await fetch('/faculty/students/bulk-add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(validRows),
            });
            const data = await response.json();
            if (response.ok) {
                showToast(`Registered ${data.count} students accounts`, 'success');
                resetAll();
            } else {
                showToast(data.error || 'Failed to register students', 'error');
            }
        } catch (e) {
            showToast('Failed to process accounts', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, overflow: 'auto' }} className="bg-gradient-to-br from-slate-50 to-slate-200">
                <AnimatedBackground userType="faculty" />
                <div className="relative z-10 max-w-5xl mx-auto p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                                <FileSpreadsheet className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Student Registration</h1>
                                <p className="text-gray-600">Upload a CSV to create student accounts</p>
                            </div>
                        </div>
                        <a href="/admin-dashboard" className="text-gray-600 hover:text-gray-800 flex items-center">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Faculty
                        </a>
                    </div>

                    {/* Upload Card */}
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-6 ">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Upload .csv file</h2>
                                <p className="text-sm text-gray-600">Required headers: Name, Email, Phone</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={handleUseSample} type="button" className="text-sm px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">Use sample</button>
                                <button onClick={resetAll} type="button" className="text-sm px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center">
                                    <Trash2 className="w-4 h-4 mr-1" /> Reset
                                </button>
                            </div>
                        </div>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-gray-50">
                            <input ref={fileInputRef} type="file" accept=".csv" className="hidden" onChange={handleFileChange} />
                            <UploadCloud className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                            <p className="text-gray-700 mb-1">Drag and drop your CSV here, or</p>
                            <button type="button" onClick={handleFilePick} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg">Browse files</button>
                            {fileName && (
                                <div className="mt-3 text-sm text-gray-600">Selected: <span className="font-medium text-gray-800">{fileName}</span></div>
                            )}
                        </div>
                    </div>

                    {/* Validation Summary */}
                    {(parsed.headers.length > 0) && (
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-6">
                            <div className="flex items-center mb-4">
                                {invalidRows.length ? (
                                    <AlertCircle className="w-5 h-5 text-orange-500 mr-2" />
                                ) : (
                                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" />
                                )}
                                <h2 className="text-lg font-semibold text-gray-900">Validation Results</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="text-gray-600">Headers</div>
                                    <div className="font-medium text-gray-900">{parsed.headers.join(', ')}</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="text-gray-600">Valid rows</div>
                                    <div className="font-medium text-green-700">{validRows.length}</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="text-gray-600">Invalid rows</div>
                                    <div className="font-medium text-orange-600">{invalidRows.length}</div>
                                </div>
                            </div>

                            {invalidRows.length > 0 && (
                                <div className="mt-4">
                                    <div className="text-sm text-gray-700 mb-2">Issues</div>
                                    <div className="max-h-48 overflow-auto border border-gray-200 rounded-lg">
                                        <table className="min-w-full text-sm">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="text-left p-2 border-b">Row</th>
                                                    <th className="text-left p-2 border-b">Details</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {invalidRows.map((r) => (
                                                    <tr key={r.index} className="odd:bg-white even:bg-gray-50">
                                                        <td className="p-2 border-b text-gray-600">{r.index}</td>
                                                        <td className="p-2 border-b">
                                                            <div className="text-gray-800">{r.issues.join('; ')}</div>
                                                            <div className="text-gray-500">{r.data?.name} | {r.data?.email} | {r.data?.phone}</div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Preview */}
                    {validRows.length > 0 && (
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-lg font-semibold text-gray-900">Ready to Register</h2>
                                <div className="text-sm text-gray-600">Using phone as initial password</div>
                            </div>
                            <div className="max-h-64 overflow-auto border border-gray-200 rounded-lg">
                                <table className="min-w-full text-sm">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="text-left p-2 border-b">Name</th>
                                            <th className="text-left p-2 border-b">Email</th>
                                            <th className="text-left p-2 border-b">Phone</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {validRows.map((r, idx) => (
                                            <tr key={idx} className="odd:bg-white even:bg-gray-50">
                                                <td className="p-2 border-b text-gray-800">{r.name}</td>
                                                <td className="p-2 border-b text-gray-800">{r.email}</td>
                                                <td className="p-2 border-b text-gray-800">{r.phone}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={handleSubmit} disabled={isSubmitting || validRows.length === 0} className="px-5 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50">
                            {isSubmitting ? 'Registering…' : `Register ${validRows.length || ''} Students`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddStudents;


