import imagem from '../../assets/perfil.png';
import IconDropDown from '../../utils/IconDropDown';
import IconLogo from '../../utils/IconLogo';
import IconTitle from '../../utils/IconTitle';

export default function Navbar() {
  return (
    <div className="flex justify-between pb-12">
      <div className="flex items-center gap-4">
        <IconLogo />
        <IconTitle />
      </div>
      <div className="flex items-center gap-2.5">
        <img
          width={40}
          height={40}
          src={imagem}
          alt={`imagem de ${'fulano'}`}
          className="rounded-full"
        />
        <button type="button" className="cursor-pointer">
          <IconDropDown />
        </button>
      </div>
    </div>
  );
}
