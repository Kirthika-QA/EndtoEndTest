import fs from 'fs';
import {parse} from 'csv-parse/sync';

export class DataProvider {

    static getDatafromJson(filePath: string): any {
        const jsonData = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(jsonData);
    }

    static getDatafromCsv(filePath: string): any[] {
        const csvData = fs.readFileSync(filePath, 'utf-8');
        return parse(csvData, {
            columns: true,
            skip_empty_lines: true
        });
    }
}
