import { Appointment } from '../types';

const getCounts = (items: string[]): Record<string, number> => {
    if (items.length === 0) return {};
    return items.reduce((acc, value) => {
        acc[value] = (acc[value] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
};

const getMostCommon = (counts: Record<string, number>): string => {
    if (Object.keys(counts).length === 0) return 'N/A';
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
};

const getLeastCommon = (counts: Record<string, number>): string => {
    if (Object.keys(counts).length === 0) return 'N/A';
    return Object.keys(counts).reduce((a, b) => counts[a] < counts[b] ? a : b);
};

const generateFactsForKey = (
    appointments: Appointment[], 
    key: 'Status' | 'Appt_type',
    noun: string,
    adjective: string
): string[] => {
    if (!appointments || appointments.length === 0) {
        return [`No ${noun} data available.`];
    }

    const items = appointments.map(a => a[key]).filter(Boolean);
    const totalAppointments = appointments.length;

    if (items.length === 0) {
        return [`No valid ${noun} data found.`];
    }

    const counts = getCounts(items);
    const mostCommon = getMostCommon(counts);
    const leastCommon = getLeastCommon(counts);
    const mostCommonCount = counts[mostCommon] || 0;
    const mostCommonPercentage = ((mostCommonCount / totalAppointments) * 100).toFixed(0);
    
    // Handle edge case where there is only one type, making most and least common the same
    if (mostCommon === leastCommon) {
       return [
            `There is only one unique appointment ${noun}: "${mostCommon}".`,
            `It accounts for 100% of the ${totalAppointments} analyzed appointments.`,
            `This is the only ${noun} recorded in the dataset.`,
            `All appointments share this same ${noun}.`,
            `There is no variation among appointment ${noun}s.`
       ];
    }

    const leastCommonCount = counts[leastCommon] || 0;
    const leastCommonPercentage = ((leastCommonCount / totalAppointments) * 100).toFixed(1);

    return [
        `The most ${adjective} ${noun} is "${mostCommon}".`,
        `"${mostCommon}" accounts for ${mostCommonPercentage}% of appointments.`,
        `The least ${adjective} ${noun} is "${leastCommon}".`,
        `"${leastCommon}" represents just ${leastCommonPercentage}% of the records.`,
        `There are ${mostCommonCount} instances of "${mostCommon}", versus only ${leastCommonCount} for "${leastCommon}".`
    ];
};


export const generateStatusFacts = (appointments: Appointment[]): string[] => {
    return generateFactsForKey(appointments, 'Status', 'status', 'common');
};

export const generateAppointmentTypeFacts = (appointments: Appointment[]): string[] => {
    return generateFactsForKey(appointments, 'Appt_type', 'type', 'frequent');
};
