import { Card } from "@/components/Card/Card";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const CardPage = () => {
  const normalCard = `import { Card } from "@/components/Card/Card";

<Card
  variant="light"
  title="User card"
  description="This is a user detail card"
  image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
/>`;

  const darkCard = `import { Card } from "@/components/Card/Card";

<Card
  variant="dark"
  title="User card"
  hoverEffect="none"
  description="This is a user detail card"
  image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
/>`;

  const outLineCard = `import { Card } from "@/components/Card/Card";

<Card
  variant="outline"
  title="User card"
  hoverEffect="shadow"
  description="This is a user detail card"
  image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
/>`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: "light",
      description: "Props of the cards",
    },
    {
      prop: "hoverEffect",
      type: '"none" | "scale" | "shadow"',
      default: "scale",
      description: "Hover effects",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Custom CSS classes",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Card</h1>
        <p className="text-xl text-gray-600">
          The Card component is a container for grouping content with a border
          and padding.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={normalCard}>
          <Card
            variant="light"
            title="User card"
            description="This is a user detail card"
            image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
          />
        </ComponentDemo>
        <ComponentDemo code={darkCard}>
          <Card
            variant="dark"
            title="User card"
            hoverEffect="none"
            description="This is a user detail card"
            image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
          />
        </ComponentDemo>
        <ComponentDemo code={outLineCard}>
          <Card
            variant="outline"
            title="User card"
            hoverEffect="shadow"
            description="This is a user detail card"
            image="https://images.unsplash.com/photo-1761198047035-577c8a197375?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1015"
          />
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CardPage;
