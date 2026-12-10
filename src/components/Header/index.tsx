import Button from '../shared/Button';

import GreetingSection from './GreetingSection';
import Navbar from './Navbar';

export default function Header() {
  return (
    <div>
      <Navbar />
      <GreetingSection userName="userName" />
      <Button textLabel="Log today's mood" />
    </div>
  );
}
