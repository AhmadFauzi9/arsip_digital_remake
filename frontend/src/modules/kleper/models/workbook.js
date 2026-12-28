import {newWorkbook} from "@/utils/workbook";
import {KLEPER_COLUMNS,groupKleper} from "./kleper";

export async function writeKleperWorkbook(rows,filterSummary){
 const book=await newWorkbook();
 for(const group of groupKleper(rows)){
  const sheet=book.addWorksheet(`KLEPER ${group.letter}`,{pageSetup:{paperSize:9,orientation:"landscape",fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:"1:3",margins:{left:.3,right:.3,top:.4,bottom:.4,header:.15,footer:.15}}});
  sheet.columns=KLEPER_COLUMNS.map(c=>({key:c.key,width:c.width}));sheet.mergeCells("A1:H1");sheet.getCell("A1").value=`BUKU KLEPER (${group.letter})`;sheet.getRow(1).height=32;sheet.getCell("A1").font={name:"Calibri",size:20,bold:true};sheet.getCell("A1").alignment={horizontal:"center",vertical:"middle"};
  sheet.mergeCells("A2:H2");sheet.getCell("A2").value=filterSummary;sheet.getCell("A2").alignment={wrapText:true,vertical:"middle"};sheet.getCell("A2").font={name:"Calibri",size:10};sheet.getRow(2).height=30;
  sheet.getRow(3).values=KLEPER_COLUMNS.map(c=>c.label);sheet.getRow(3).height=30;
  group.rows.forEach(row=>sheet.addRow(KLEPER_COLUMNS.map(c=>row[c.key]??"")));
  for(let i=3;i<=sheet.rowCount;i++){
   const row=sheet.getRow(i);if(i>3)row.height=34;
   row.eachCell({includeEmpty:true},(cell,j)=>{cell.font={name:"Calibri",size:11,bold:i===3};cell.alignment={vertical:"middle",horizontal:i===3||![3,8].includes(j)?"center":"left",wrapText:[3,8].includes(j)};cell.border={top:{style:"thin"},bottom:{style:"thin"},left:{style:"thin"},right:{style:"thin"}};});
  }
  for(const column of [2,4,5,6,7])sheet.getColumn(column).numFmt="@";
  sheet.views=[{state:"frozen",ySplit:3}];sheet.autoFilter="A3:H3";sheet.pageSetup.printArea=`A1:H${sheet.rowCount}`;
 }
 return book.xlsx.writeBuffer();
}
