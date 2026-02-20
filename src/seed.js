import { collection, addDoc, getDocs, deleteDoc } from "firebase/firestore";
import { db } from "./firebase.js";

const procedures = [
    { package_id: "PKG-101", procedure_code: "99213", display_name: "Full Body Checkup" },
    { package_id: "PKG-102", procedure_code: "80053", display_name: "Comprehensive Metabolic Panel" },
    { package_id: "PKG-103", procedure_code: "70450", display_name: "CT Scan Head or Brain" },
    { package_id: "PKG-104", procedure_code: "99214", display_name: "Detailed Medical Consultation" },
    { package_id: "PKG-105", procedure_code: "85025", display_name: "Complete Blood Count (CBC)" },
    { package_id: "PKG-106", procedure_code: "73721", display_name: "MRI Knee Joint" }
];

const insurance_plans = [
    { procedure_code: "99213", plan_name: "BlueShield PPO", coverage_amount: 500, is_covered: true },
    { procedure_code: "99213", plan_name: "Medicare Part B", coverage_amount: 350, is_covered: true },
    { procedure_code: "99213", plan_name: "Basic Health HMO", coverage_amount: 0, is_covered: false },

    { procedure_code: "80053", plan_name: "BlueShield PPO", coverage_amount: 150, is_covered: true },
    { procedure_code: "80053", plan_name: "Aetna Preferred", coverage_amount: 100, is_covered: true },

    { procedure_code: "70450", plan_name: "BlueShield PPO", coverage_amount: 1200, is_covered: true },
    { procedure_code: "70450", plan_name: "Basic Health HMO", coverage_amount: 0, is_covered: false },

    { procedure_code: "99214", plan_name: "Cigna Premier", coverage_amount: 600, is_covered: true },
    { procedure_code: "99214", plan_name: "United Health Choice", coverage_amount: 450, is_covered: true },

    { procedure_code: "85025", plan_name: "Aetna Preferred", coverage_amount: 80, is_covered: true },
    { procedure_code: "85025", plan_name: "Medicare Part B", coverage_amount: 60, is_covered: true },
    { procedure_code: "85025", plan_name: "Basic Health HMO", coverage_amount: 40, is_covered: true },

    { procedure_code: "73721", plan_name: "BlueShield PPO", coverage_amount: 1500, is_covered: true },
    { procedure_code: "73721", plan_name: "Cigna Premier", coverage_amount: 1300, is_covered: true },
    { procedure_code: "73721", plan_name: "United Health Choice", coverage_amount: 0, is_covered: false },
    { procedure_code: "73721", plan_name: "Basic Health HMO", coverage_amount: 0, is_covered: false }
];

export async function seedDatabase() {
    try {
        // Clear existing procedures
        const procSnapshot = await getDocs(collection(db, "procedures"));
        procSnapshot.forEach(async (docSnap) => {
            await deleteDoc(docSnap.ref);
        });

        // Clear existing insurance plans
        const insSnapshot = await getDocs(collection(db, "insurance_plans"));
        insSnapshot.forEach(async (docSnap) => {
            await deleteDoc(docSnap.ref);
        });

        // Seed procedures
        for (const proc of procedures) {
            await addDoc(collection(db, "procedures"), proc);
        }

        // Seed insurance plans
        for (const plan of insurance_plans) {
            await addDoc(collection(db, "insurance_plans"), plan);
        }

        alert("Database seeded successfully!");
    } catch (error) {
        console.error("Error seeding database: ", error);
        alert("Error seeding database (check console/firebase config).");
    }
}
