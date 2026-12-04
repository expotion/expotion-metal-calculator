export type ShapeId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
/** Cross-section dimensions are in millimetres, length in metres, and weight in kilograms. */
export type CalculatorInput = {
    shapeId: ShapeId;
    metalId: number;
    alloyId: number | null;
    width?: number;
    height?: number;
    s?: number;
    s2?: number;
    /** Outer diameter for round sections, or width across flats for hexagonal bars. */
    diameter?: number;
    quantity?: number;
    length?: number;
};
export type CalculatorResult = {
    weight: string;
    errors: string[];
};
export type MeasurementField = "width" | "height" | "s" | "s2" | "diameter" | "quantity" | "length";
export declare const requiredByShape: Record<ShapeId, MeasurementField[]>;
export declare function calculateWeight(input: CalculatorInput): CalculatorResult;
export declare const defaultInput: CalculatorInput;
