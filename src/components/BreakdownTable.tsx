import { HOAResult } from '../logic/hoaCalculations';

interface BreakdownTableProps {
    result: HOAResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Base HOA Fee</td>
                        <td>{formatCurrency(result.baseLow)}</td>
                        <td>{formatCurrency(result.baseHigh)}</td>
                    </tr>
                    {(result.sizeAdjustmentLow > 0 || result.sizeAdjustmentHigh > 0) && (
                        <tr>
                            <td>Size Adjustment</td>
                            <td>{formatCurrency(result.sizeAdjustmentLow)}</td>
                            <td>{formatCurrency(result.sizeAdjustmentHigh)}</td>
                        </tr>
                    )}
                    {(result.amenitiesSurchargeLow > 0 || result.amenitiesSurchargeHigh > 0) && (
                        <tr>
                            <td>Amenities Surcharge</td>
                            <td>{formatCurrency(result.amenitiesSurchargeLow)}</td>
                            <td>{formatCurrency(result.amenitiesSurchargeHigh)}</td>
                        </tr>
                    )}
                    {(result.assessmentLow > 0 || result.assessmentHigh > 0) && (
                        <tr>
                            <td>Special Assessment Impact</td>
                            <td>{formatCurrency(result.assessmentLow)}</td>
                            <td>{formatCurrency(result.assessmentHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Monthly HOA Fee</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
