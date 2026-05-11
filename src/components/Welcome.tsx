type WelcomeProps = {
  name: string;
};

export function Welcome({ name }: WelcomeProps) {
  return <h1>Bem-vindo, {name}!</h1>;
}