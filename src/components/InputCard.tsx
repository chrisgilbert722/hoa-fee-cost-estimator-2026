import { HOAInput } from '../logic/hoaCalculations';

interface InputCardProps {
    values: HOAInput;
    onChange: (values: HOAInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const update = (field: keyof HOAInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="propertyType">Property Type</label>
                <select
                    id="propertyType"
                    value={values.propertyType}
                    onChange={(e) => update('propertyType', e.target.value)}
                >
                    <option value="condo">Condo</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="planned">Planned Community (Single-Family)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="unitSize">Unit Size</label>
                <select
                    id="unitSize"
                    value={values.unitSize}
                    onChange={(e) => update('unitSize', e.target.value)}
                >
                    <option value="small">Small (under 1,000 sq ft)</option>
                    <option value="medium">Medium (1,000–2,000 sq ft)</option>
                    <option value="large">Large (2,000+ sq ft)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="amenities">Amenities Level</label>
                <select
                    id="amenities"
                    value={values.amenities}
                    onChange={(e) => update('amenities', e.target.value)}
                >
                    <option value="basic">Basic (landscaping, trash)</option>
                    <option value="standard">Standard (pool, gym, security)</option>
                    <option value="luxury">Luxury (concierge, valet, elevators)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="location">Location Cost Level</label>
                <select
                    id="location"
                    value={values.location}
                    onChange={(e) => update('location', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="specialAssessments">Special Assessments</label>
                <select
                    id="specialAssessments"
                    value={values.specialAssessments}
                    onChange={(e) => update('specialAssessments', e.target.value)}
                >
                    <option value="none">None Expected</option>
                    <option value="occasional">Occasional (+$25–75/mo average)</option>
                    <option value="ongoing">Ongoing (+$75–200/mo)</option>
                </select>
            </div>
        </div>
    );
}
