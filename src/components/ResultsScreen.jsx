import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import {
    ArrowLeft,
    Stethoscope,
    ShieldCheck,
    ShieldAlert,
    ServerCrash
} from 'lucide-react';

export default function ResultsScreen() {
    const { procedureCode } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const displayName = location.state?.displayName || 'Unknown Procedure';
    const packageId = location.state?.packageId || '';

    useEffect(() => {
        const fetchInsurancePlans = async () => {
            try {
                const q = query(collection(db, 'insurance_plans'), where('procedure_code', '==', procedureCode));
                const querySnapshot = await getDocs(q);

                const fetchedPlans = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setPlans(fetchedPlans);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch insurance plans. Please verify your Firebase connection.');
            } finally {
                setLoading(false);
            }
        };

        if (procedureCode) {
            fetchInsurancePlans();
        }
    }, [procedureCode]);

    return (
        <div className="card results-card">
            <button
                className="btn-secondary"
                onClick={() => navigate('/')}
                style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
                <ArrowLeft size={16} />
                Back to Search
            </button>

            <div className="procedure-header">
                <div className="procedure-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '0.5rem', borderRadius: '0.75rem', color: 'var(--accent-primary)' }}>
                            <Stethoscope size={24} />
                        </div>
                        <h1>{displayName}</h1>
                    </div>
                    <p className="subtitle" style={{ marginBottom: 0 }}>
                        Procedure Details and Coverage Information
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <span className="tag" style={{ marginBottom: '0.5rem' }}>CODE: {procedureCode}</span>
                    {packageId && <div><span className="tag" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>PKG: {packageId}</span></div>}
                </div>
            </div>

            <h2 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                Available Insurance Plans
            </h2>

            {loading ? (
                <div style={{ padding: '3rem', textAlign: 'center' }}>
                    <ServerCrash className="loading-spinner" size={32} style={{ color: 'var(--accent-primary)', margin: '0 auto 1rem' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Retrieving coverage details...</p>
                </div>
            ) : error ? (
                <div className="error-message">
                    <ShieldAlert size={20} />
                    {error}
                </div>
            ) : plans.length === 0 ? (
                <div className="no-results">
                    <ShieldAlert className="no-results-icon" />
                    <h3>No Coverage Found</h3>
                    <p style={{ marginTop: '0.5rem' }}>We couldn't find any insurance plans associated with this procedure code ({procedureCode}).</p>
                </div>
            ) : (
                <div className="plans-grid">
                    {plans.map((plan) => (
                        <div key={plan.id} className="plan-item">
                            <div className="plan-details">
                                <span className="plan-name">{plan.plan_name}</span>
                                <div className="plan-coverage">
                                    <span className={`status-badge ${plan.is_covered ? 'status-covered' : 'status-not-covered'}`}>
                                        {plan.is_covered ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                                        {plan.is_covered ? 'Covered' : 'Not Covered'}
                                    </span>
                                </div>
                            </div>
                            <div className="amount" style={{ color: plan.is_covered ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                ${plan.coverage_amount.toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
