import { Badge, Button, Dropdown, Select, TextInput } from 'flowbite-react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { Icon } from '@iconify/react';
import { Table } from 'flowbite-react';

import product1 from '/src/assets/images/products/s1.jpg';
import { useEffect, useState } from 'react';

const MadTable = () => {
  const [valueSearch, setValueSearch] = useState('');
  const [dataFilter, setDataFilter] = useState({});

  useEffect(() => {
    setDataFilter(valueSearch);
  }, [valueSearch, dataFilter]);

  const MadTableData = [
    {
      mad: 'MaD.1',
      fullName_CR: 'Trần Hữu Lộc',
      PB_CR: 'Kế hoạch',
      fullName_UD: 'Vũ Xuân Sơn',
      img: product1,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name_SP: 'Nem nướng GS Nem nướng GS Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      status: {
        statusCode: 3,
        statusText: 'Hoàn thành',
        statusColor: 'success',
      },
      step: 3,
      createAt: '25/11/2025 15:30',
    },
    {
      mad: 'MaD.1',
      fullName_CR: 'Trần Hữu Lộc',
      PB_CR: 'Kế hoạch',
      fullName_UD: 'Vũ Xuân Sơn',
      img: product1,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name_SP: 'Nem nướng GS Nem nướng GS Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      status: {
        statusCode: 2,
        statusText: 'Kiểm tra',
        statusColor: 'warning',
      },
      step: 2,
      createAt: '25/11/2025 15:30',
    },
    {
      mad: 'MaD.1',
      fullName_CR: 'Trần Hữu Lộc',
      PB_CR: 'Kế hoạch',
      fullName_UD: 'Vũ Xuân Sơn',
      img: product1,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name_SP: 'Nem nướng GS Nem nướng GS Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      status: {
        statusCode: 1,
        statusText: 'Yêu cầu',
        statusColor: 'info',
      },
      step: 1,
      createAt: '25/11/2025 15:30',
    },
    {
      mad: 'MaD.1',
      fullName_CR: 'Trần Hữu Lộc',
      PB_CR: 'Kế hoạch',
      fullName_UD: 'Vũ Xuân Sơn',
      img: product1,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name_SP: 'Nem nướng GS Nem nướng GS Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      status: {
        statusCode: 0,
        statusText: 'Trả về',
        statusColor: 'error',
      },
      step: 0,
      createAt: '25/11/2025 15:30',
    },
  ];

  /*Table Action*/
  const tableActionData = [
    {
      icon: 'solar:add-circle-outline',
      listtitle: 'Ngưng',
    },
    {
      icon: 'solar:pen-new-square-broken',
      listtitle: 'Sửa',
    },
    {
      icon: 'solar:trash-bin-minimalistic-outline',
      listtitle: 'Hủy',
    },
    {
      icon: 'solar:flag-2-bold',
      listtitle: 'Hủy',
    },
  ];

  return (
    <>
      <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray p-6  relative w-full break-words">
        <h5 className="card-title">Danh mục phiếu yêu cầu MaD</h5>
        <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-6">
          {/* Left buttons */}
          <div className="flex items-center gap-4">
            <Button
              color="primary"
              className="flex items-center gap-5 hover:bg-lightprimary hover:text-primary"
            >
              <Icon height={18} icon={'solar:document-add-bold'} />
              Thêm yêu cầu
            </Button>
            <Button
              color="error"
              className="flex items-center gap-5 hover:bg-lighterror hover:text-error"
            >
              {' '}
              <Icon height={18} icon={'solar:refresh-circle-bold'} />
              Hủy lọc
            </Button>
          </div>

          {/* Right filters */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <TextInput
              id="valueSearch"
              type="text"
              placeholder="Nhập nội dung tìm kiếm"
              onChange={(e) => setValueSearch(e.target.value)}
              className="form-control form-rounded-xl w-full lg:w-64"
            />

            <Select id="filter" className="select-md w-full lg:w-48">
              <option selected>Lọc theo trạng thái</option>
              <option>Hoàn thành</option>
              <option>Yêu cầu</option>
              <option>Kiểm tra</option>
              <option>Trả về</option>
            </Select>
          </div>
        </div>

        <div className="mt-3">
          <div className="overflow-x-auto">
            <Table hoverable>
              <Table.Head className="text-nowrap bg-lightprimary">
                <Table.HeadCell className="">MaD</Table.HeadCell>
                <Table.HeadCell>Ngày yêu cầu</Table.HeadCell>
                <Table.HeadCell>Nhóm VTHH</Table.HeadCell>
                <Table.HeadCell>Mã dự kiến</Table.HeadCell>
                <Table.HeadCell>Tên yêu cầu</Table.HeadCell>
                <Table.HeadCell>Người lập phiếu</Table.HeadCell>
                <Table.HeadCell>Người cập nhật</Table.HeadCell>
                <Table.HeadCell>Trạng thái</Table.HeadCell>
                <Table.HeadCell className="text-nowrap">Tùy chọn</Table.HeadCell>
                <Table.HeadCell></Table.HeadCell>
              </Table.Head>
              <Table.Body className="divide-y divide-border dark:divide-darkborder ">
                {MadTableData.map((item, index) => (
                  <Table.Row key={index}>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <h6 className="text-sm text-primary">{item.mad}</h6>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <h6 className="text-sm font-normal">{item.createAt}</h6>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm font-normal">{item.ten_VTHH}</h6>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm">{item.ma_SP}</h6>
                        </div>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm">{item.name_SP}</h6>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="flex items-center gap-3 truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm font-normal">{item.fullName_CR}</h6>
                          {item.step <= 1 ? (
                            <div className="flex items-center justify-center p-1 bg-error text-white rounded-full">
                              <Icon icon={'solar:flag-2-bold'} height={13} />
                            </div>
                          ) : (
                            <Icon
                              icon={'solar:check-circle-bold'}
                              color="success"
                              className="text-success"
                              height={23}
                            />
                          )}
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="flex items-center gap-3 truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm font-normal">{item.fullName_UD}</h6>
                          {item.status.statusCode == 0 ? (
                            <div className="flex items-center justify-center p-1 bg-info text-white rounded-full">
                              <Icon icon={'solar:reply-outline'} height={13} />
                            </div>
                          ) : item.step == 2 ? (
                            <div className="flex items-center justify-center p-1 bg-error text-white rounded-full">
                              <Icon icon={'solar:flag-2-bold'} height={13} />
                            </div>
                          ) : item.step > 2 ? (
                            <Icon
                              icon={'solar:check-circle-bold'}
                              color="success"
                              className="text-success"
                              height={23}
                            />
                          ) : (
                            ''
                          )}
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Badge
                        color={`light${item.status.statusColor}`}
                        className={`text-${item.status.statusColor}`}
                      >
                        {item.status.statusText}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell>
                      <Dropdown
                        label=""
                        dismissOnClick={false}
                        renderTrigger={() => (
                          <span className="h-9 w-9 flex justify-center items-center rounded-full hover:bg-lightprimary hover:text-primary cursor-pointer">
                            <HiOutlineDotsVertical size={22} />
                          </span>
                        )}
                      >
                        {tableActionData.map((items, index) => (
                          <Dropdown.Item key={index} className="flex gap-3">
                            {' '}
                            <Icon icon={`${items.icon}`} height={18} />
                            <span>{items.listtitle}</span>
                          </Dropdown.Item>
                        ))}
                      </Dropdown>
                    </Table.Cell>
                    <Table.Cell>
                      {/* <Badge
                        color={`light${item.statuscolor}`}
                        className={`text-${item.statuscolor}`}
                      >
                        {item.statustext}
                      </Badge> */}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
};

export { MadTable };
