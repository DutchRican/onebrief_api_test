export interface ColorData {
	id: number;
	value: string;
	color: string;
	date: string;
	description: string;
	status: string;
	additionalInfo?: string;
	errorDetails?: string;
}

export interface Result {
	[key: string]: {
		pass: ColorData[],
		fail: ColorData[],
		pending: ColorData[],
		skipped: ColorData[]
	}
}