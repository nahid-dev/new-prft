import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Using a JSON file for local persistence
const filePath = path.join(process.cwd(), 'contstant', 'visitor.json');

const getCount = () => {
    try {
        if (!fs.existsSync(filePath)) {
            const initial = { count: 0 };
            fs.writeFileSync(filePath, JSON.stringify(initial, null, 2));
            return initial;
        }
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading visitor count:", error);
        return { count: 0 };
    }
};

const saveCount = (data) => {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error saving visitor count:", error);
    }
};

export async function GET() {
    const data = getCount();
    return NextResponse.json(data);
}

export async function POST() {
    const data = getCount();
    data.count += 1;
    saveCount(data);
    return NextResponse.json(data);
}
