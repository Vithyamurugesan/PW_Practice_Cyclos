
const ExcelJS = require('exceljs');
const path = require('path');

const workbookPath = path.join(
    __dirname,
    '../testData/Cyclos_TestData.xlsx'
);

// Read complete worksheet
async function readExcel(sheetName) {

    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(workbookPath);

    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
        throw new Error(`Worksheet not found: ${sheetName}`);
    }

    const headers = worksheet.getRow(1).values.slice(1);

    if (!headers.length || headers.some(header => !header)) {
        throw new Error(`Invalid column headers in ${sheetName}`);
    }

    const data = [];

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const rowData = {};

        headers.forEach((header, index) => {

            rowData[header] = row.getCell(index + 1).value ?? '';

        });

        if (Object.values(rowData).some(value => value !== '')) {
            data.push(rowData);
        }

    });

    return data;
}

// Get particular row using TestCaseID
async function getExcelData(sheetName, columnName, value) {

    const data = await readExcel(sheetName);

    const result = data.find(row =>
        String(row[columnName]).trim() === String(value).trim()
    );

    if (!result) {
        throw new Error(`No matching data found for ${value}`);
    }

    return result;
}

module.exports = {
    readExcel,
    getExcelData
};




