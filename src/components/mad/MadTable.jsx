import { Badge, Dropdown, Progress } from 'flowbite-react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { Icon } from '@iconify/react';
import { Table } from 'flowbite-react';

import product1 from '/src/assets/images/products/s1.jpg';
import product2 from '/src/assets/images/products/s2.jpg';
import product3 from '/src/assets/images/products/s3.jpg';
import product4 from '/src/assets/images/products/s4.jpg';

const MadTable = () => {
  const ProductTableData = [
    {
      img: product1,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name: 'Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      processcolor: 'bg-warning',
      statuscolor: 'secondary',
      statustext: 'Confirmed',
    },
    {
      img: product2,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name: 'Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 100,
      processcolor: 'bg-success',
      statuscolor: 'success',
      statustext: 'Confirmed',
    },
    {
      img: product3,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name: 'Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 100,
      processcolor: 'bg-error',
      statuscolor: 'error',
      statustext: 'Cancelled',
    },
    {
      img: product4,
      ma_SP: '1700-HE12-G500',
      ten_VTHH: 'Thành phẩm',
      ten_NSP: 'Nem nướng',
      name: 'Nem nướng GS',
      payment: '99.000VNĐ',
      paymentstatus: 'Không giảm',
      process: 45,
      processcolor: 'bg-warning',
      statuscolor: 'secondary',
      statustext: 'Confirmed',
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
  ];

  return (
    <>
      <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray p-6  relative w-full break-words">
        <h5 className="card-title">Danh mục VTHH</h5>
        <div className="mt-3">
          <div className="overflow-x-auto">
            <Table hoverable>
              <Table.Head>
                <Table.HeadCell className="p-6">Mad</Table.HeadCell>
                <Table.HeadCell>Ngày lập phiếu</Table.HeadCell>
                <Table.HeadCell>Mã dự kiến</Table.HeadCell>
                <Table.HeadCell>Tên yêu cầu</Table.HeadCell>
                <Table.HeadCell>Người lập phiếu</Table.HeadCell>
                <Table.HeadCell>Người cập nhật</Table.HeadCell>
                <Table.HeadCell>Trạng thái</Table.HeadCell>
                <Table.HeadCell className="text-nowrap">Tùy chọn</Table.HeadCell>
                <Table.HeadCell></Table.HeadCell>
              </Table.Head>
              <Table.Body className="divide-y divide-border dark:divide-darkborder ">
                {ProductTableData.map((item, index) => (
                  <Table.Row key={index}>
                    <Table.Cell className="whitespace-nowrap ps-3">
                      <div className="flex gap-3 items-center">
                        <img src={item.img} alt="icon" className="h-[60px] w-[60px] rounded-md" />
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
                          <h6 className="text-sm">{item.name}</h6>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <h5 className="text-base text-wrap">
                        {item.payment}
                        <span className="text-dark opacity-70">
                          <span className="mx-1">/</span>499
                        </span>
                      </h5>
                      <div className="text-sm font-medium text-dark opacity-70 mb-2 text-wrap">
                        {item.paymentstatus}
                      </div>
                      <div className="me-5">
                        <Progress
                          progress={item.process}
                          color={`${item.processcolor}`}
                          className={`${item.processcolor}`}
                          size={'sm'}
                        />
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm">{item.ten_VTHH}</h6>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <div className="flex gap-3 items-center">
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm">{item.ten_NSP}</h6>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Badge
                        color={`light${item.statuscolor}`}
                        className={`text-${item.statuscolor}`}
                      >
                        {item.statustext}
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
