import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Search, Package, AlertCircle } from 'lucide-react';
import { seedDatabase } from '../seed';

export default function SearchScreen() {
    const [packageId, setPackageId] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        setError('');

        if (!packageId.trim()) {
            setError('Please enter a Package ID');
            return;
        }

        setLoading(true);
        try {
            if (db.app.options.apiKey === 'YOUR_API_KEY') {
                throw new Error('Please configure your Firebase credentials in src/firebase.js. Or use the demo data by clicking Seed Demo Data if you have configured it.');
            }

            const q = query(collection(db, 'procedures'), where('package_id', '==', packageId.trim()));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                setError(`No procedure found for Package ID: ${packageId}`);
                setLoading(false);
                return;
            }

            // Get the first matching procedure
            const docData = querySnapshot.docs[0].data();

            // Navigate to results screen with the procedure code and display name
            navigate(`/results/${docData.procedure_code}`, {
                state: {
                    displayName: docData.display_name,
                    packageId: docData.package_id
                }
            });
        } catch (err) {
            console.error(err);
            setError(err.message || 'Error querying database. Check your Firebase config.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h1 className="title">Find Procedure</h1>
            <p className="subtitle">Enter your package ID to discover associated clinical procedures and insurance plans.</p>

            <form onSubmit={handleSearch}>
                <div className="input-group">
                    <label className="input-label" htmlFor="packageId">Package ID</label>
                    <div className="input-wrapper">
                        <Package className="input-icon" size={20} />
                        <input
                            id="packageId"
                            type="text"
                            className="input-field"
                            placeholder="e.g. PKG-101"
                            value={packageId}
                            onChange={(e) => setPackageId(e.target.value)}
                            autoFocus
                        />
                    </div>
                    {error && (
                        <div className="error-message">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="btn"
                    disabled={loading}
                >
                    {loading ? (
                        <Search className="loading-spinner" size={20} />
                    ) : (
                        <Search size={20} />
                    )}
                    {loading ? 'Searching...' : 'Search Package'}
                </button>
            </form>

            <div style={{ marginTop: '2rem', textAlign: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    Database empty or testing? Add demo data:
                </p>
                <button onClick={seedDatabase} className="btn btn-secondary">
                    Seed Demo Data to Firebase
                </button>
            </div>
        </div>
    );
}
