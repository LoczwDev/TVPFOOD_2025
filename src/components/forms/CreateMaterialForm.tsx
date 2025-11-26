import { Label, TextInput, Select, Button } from 'flowbite-react';
import { useState } from 'react';
import * as XLSX from 'xlsx';
const CreateMaterialForm = () => {
  const [excelData, setExcelData] = useState({});
//   const [fileExcel, setFileExcel] = useState('');

//   useEffect(() => {}, [fileExcel]);

  const getCellValue = (sheet: XLSX.WorkSheet, cell: string) => {
    return sheet[cell]?.v ?? null;
  };
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // setFileExcel(fileExcel);

    const reader = new FileReader();

    reader.onload = (evt: ProgressEvent<FileReader>) => {
      const binaryStr = evt.target?.result;
      if (!binaryStr) return;

      // Đọc workbook
      const workbook = XLSX.read(binaryStr, { type: 'binary' });

      // Lấy sheet đầu tiên
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const obj: any = {
        A25: getCellValue(sheet, 'A25'),
        B10: getCellValue(sheet, 'B10'),
        C7: getCellValue(sheet, 'C7'),
        D30: getCellValue(sheet, 'D30'),
      };
      // Lưu state
      setExcelData(obj);
    };

    reader.readAsBinaryString(file);
  };

  console.log(excelData);
  
  return (
    <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray p-6 relative w-full break-words">
      <h5 className="card-title text-center text-primary text-3xl">Tạo mới mã Vật tư hàng hóa</h5>
      <div className="mt-6">
        <div className="grid grid-cols-12 gap-30">
          <div className="lg:col-span-6 col-span-12">
            <div className="flex  flex-col gap-4">
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="name" value="Tên mã cần tạo" />
                </div>
                <TextInput
                  id="name"
                  type="text"
                  placeholder="Nhập tên mã cần tạo"
                  required
                  className="form-control form-rounded-xl"
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email1" value="Your email" />
                </div>
                <TextInput
                  id="email1"
                  type="email"
                  placeholder="name@materialm.com"
                  required
                  className="form-control form-rounded-xl"
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="password1" value="Your password" />
                </div>
                <TextInput
                  id="password1"
                  type="password"
                  required
                  className="form-control form-rounded-xl"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 col-span-12">
            <div className="flex  flex-col gap-4">
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="countries1" value="Country" />
                </div>
                <Select id="countries1" required className="select-md">
                  <option>India</option>
                  <option>Canada</option>
                  <option>France</option>
                  <option>Germany</option>
                </Select>
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="countries2" value="State" />
                </div>
                <Select id="countries2" required className="select-md">
                  <option>Delhi</option>
                  <option>Gujarat</option>
                  <option>Mumbai</option>
                  <option>Chennai</option>
                </Select>
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="countries3" value="City" />
                </div>
                <Select id="countries3" required className="select-md">
                  <option>Rajkot</option>
                  <option>Ahemedabad</option>
                </Select>
              </div>
            </div>
          </div>
          <div className="col-span-12 flex gap-3">
            <Button color={'primary'}>Submit</Button>
            <Button color={'error'}>Cancel</Button>
          </div>
        </div>
      </div>

      <div style={{ padding: 20 }}>
        <h2>Đọc dữ liệu Excel</h2>

        <input type="file" accept=".xlsx, .xls, .xlsm" onChange={handleUpload} />
        {/* 
        {excelData.length > 0 && excelData.map((index, item))=> (
          <div key={index} style={{ marginTop: 20 }}>
            <h3>Ví dụ truy xuất:</h3>
            <p>Giá trị dòng 0, cột "Mã": {item.A25}</p>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default CreateMaterialForm;
