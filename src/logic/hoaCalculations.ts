export interface HOAInput {
    propertyType: 'condo' | 'townhouse' | 'planned';
    unitSize: 'small' | 'medium' | 'large';
    amenities: 'basic' | 'standard' | 'luxury';
    location: 'low' | 'average' | 'high';
    specialAssessments: 'none' | 'occasional' | 'ongoing';
}

export interface HOAResult {
    baseLow: number;
    baseHigh: number;
    sizeAdjustmentLow: number;
    sizeAdjustmentHigh: number;
    amenitiesSurchargeLow: number;
    amenitiesSurchargeHigh: number;
    assessmentLow: number;
    assessmentHigh: number;
    totalLow: number;
    totalHigh: number;
}

export const defaultValues: HOAInput = {
    propertyType: 'condo',
    unitSize: 'medium',
    amenities: 'standard',
    location: 'average',
    specialAssessments: 'none'
};

export function calculateHOAFee(input: HOAInput): HOAResult {
    // Base HOA fees by property type
    const baseFees: Record<string, { low: number; high: number }> = {
        condo: { low: 200, high: 350 },
        townhouse: { low: 150, high: 300 },
        planned: { low: 100, high: 250 }
    };

    // Unit size adjustment
    const sizeAdjustments: Record<string, { low: number; high: number }> = {
        small: { low: 0, high: 0 },
        medium: { low: 50, high: 100 },
        large: { low: 100, high: 200 }
    };

    // Amenities surcharge
    const amenitiesSurcharges: Record<string, { low: number; high: number }> = {
        basic: { low: 0, high: 0 },
        standard: { low: 100, high: 250 },
        luxury: { low: 250, high: 600 }
    };

    // Location multiplier
    const locationMultiplier: Record<string, number> = {
        low: 0.85,
        average: 1.0,
        high: 1.3
    };

    // Special assessments
    const assessments: Record<string, { low: number; high: number }> = {
        none: { low: 0, high: 0 },
        occasional: { low: 25, high: 75 },
        ongoing: { low: 75, high: 200 }
    };

    // Get base values
    const base = baseFees[input.propertyType];
    const sizeAdj = sizeAdjustments[input.unitSize];
    const amenities = amenitiesSurcharges[input.amenities];
    const locMult = locationMultiplier[input.location];
    const assessment = assessments[input.specialAssessments];

    // Apply location multiplier to base, size, and amenities
    const baseLow = Math.round(base.low * locMult);
    const baseHigh = Math.round(base.high * locMult);
    const sizeAdjustmentLow = Math.round(sizeAdj.low * locMult);
    const sizeAdjustmentHigh = Math.round(sizeAdj.high * locMult);
    const amenitiesSurchargeLow = Math.round(amenities.low * locMult);
    const amenitiesSurchargeHigh = Math.round(amenities.high * locMult);

    // Assessments are flat fees
    const assessmentLow = assessment.low;
    const assessmentHigh = assessment.high;

    // Calculate totals
    const totalLow = baseLow + sizeAdjustmentLow + amenitiesSurchargeLow + assessmentLow;
    const totalHigh = baseHigh + sizeAdjustmentHigh + amenitiesSurchargeHigh + assessmentHigh;

    return {
        baseLow,
        baseHigh,
        sizeAdjustmentLow,
        sizeAdjustmentHigh,
        amenitiesSurchargeLow,
        amenitiesSurchargeHigh,
        assessmentLow,
        assessmentHigh,
        totalLow,
        totalHigh
    };
}
