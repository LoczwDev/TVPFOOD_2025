import { Icon } from '@iconify/react/dist/iconify.js';
import logo_icon from '/src/assets/images/logos/logo-icon.png';
import { Link } from 'react-router';
import Header from './Header';

const Topbar = () => {
  return (
    <div className="flex items-center justify-between py-[5px] px-6 z-40 sticky top-0 bg-white">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="md:flex hidden items-center gap-5">
          <Link to="/" className='w-[210px]'>
            <img src={logo_icon} alt="logo" width={75} />
          </Link>
          <div className="xl:flex items-center gap-4 pl-5 border-l border-opacity-20 border-lightprimary hidden">
            <Link
              to="/"
              className="flex items-center gap-2 text-primary bg-transparent hover:text-[#714bff]"
            >
              <Icon icon="solar:window-frame-linear" width={20} />
              <h4 className="text-base font-normal leading-none text-primary hover:text-[#714bff]">
                Tiến trình
              </h4>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 text-primary bg-transparent hover:text-[#714bff]"
            >
              <Icon icon="solar:question-circle-linear" width={20} />
              <h4 className="text-base font-normal leading-none text-primary hover:text-[#714bff]">
                Trợ giúp
              </h4>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 text-primary bg-transparent hover:text-[#714bff]"
            >
              <Icon icon="solar:case-round-linear" width={20} />
              <h4 className="text-base font-normal leading-none text-primary hover:text-[#714bff]">
                Thông tin
              </h4>
            </Link>
          </div>
        </div>
      </div>
      <Header />
    </div>
  );
};

export default Topbar;
