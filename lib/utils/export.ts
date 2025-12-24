import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PlanData, WorkoutDay, Meal, Exercise } from '@/types';

export const exportPlanToPDF = (plan: PlanData) => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(22);
    doc.setTextColor(99, 102, 241); // Primary color
    doc.text('AI Fitness Coach - Personalized Plan', 14, 20);

    // Motivation
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.setFont('helvetica', 'italic');
    doc.text(`"${plan.motivation}"`, 14, 30);

    // Workout Section
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Workout Schedule', 14, 45);

    const workoutRows = plan.workoutPlan.schedule.flatMap((day: WorkoutDay) =>
        day.exercises.map((ex: Exercise) => [
            day.day,
            day.focus,
            ex.name,
            ex.sets,
            ex.reps,
            ex.rest
        ])
    );

    autoTable(doc, {
        startY: 50,
        head: [['Day', 'Focus', 'Exercise', 'Sets', 'Reps', 'Rest']],
        body: workoutRows,
        theme: 'grid',
        headStyles: { fillColor: [99, 102, 241] },
        columnStyles: {
            0: { fontStyle: 'bold' },
            2: { fontStyle: 'bold' }
        }
    });

    // Diet Section
    const finalY = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 15;
    doc.setFontSize(16);
    doc.text('Diet Plan', 14, finalY);

    const dietRows = plan.dietPlan.meals.map((meal: Meal) => [
        meal.type,
        meal.name,
        `${meal.calories} kcal`,
        `P: ${meal.macros.protein}, C: ${meal.macros.carbs}, F: ${meal.macros.fats}`,
        meal.items.join(', ')
    ]);

    autoTable(doc, {
        startY: finalY + 5,
        head: [['Type', 'Meal', 'Calories', 'Macros', 'Items']],
        body: dietRows,
        theme: 'striped',
        headStyles: { fillColor: [16, 185, 129] } // Emerald
    });

    // Save
    doc.save('AI-Fitness-Plan.pdf');
};
