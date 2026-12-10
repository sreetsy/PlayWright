const Exceljs = require("exceljs")

async function writeExcelfile(filePath,selectValue,changeValue)
{
const workBook = new Exceljs.Workbook()
await workBook.xlsx.readFile(filePath)
const workSheet = workBook.getWorksheet("Sheet1")  
let output = await readExcelfile(workSheet,selectValue)
//to change the value in particular column, based on the cell position, the cell + column position
let cell = workSheet.getCell(output.row,output.col+2)
cell.value = changeValue
await workBook.xlsx.writeFile(filePath)
console.log("Value changed")
}
async function readExcelfile(workSheet,selectValue)
{
    let output = {row:-1,col:-1}
    workSheet.eachRow((row,rowNumer)=>{
    row.eachCell((cell,colNumber)=>{
    //console.log(cell.value)
    if(cell.value === selectValue)
    {
        output.row = rowNumer
        output.col = colNumber
    }
    })
})
return output;
}
//writeExcelfile("C:/Users/HP/Downloads/Obsqura Testing.xlsx","Bradley Greer","NewYork")

module.exports = {writeExcelfile};




