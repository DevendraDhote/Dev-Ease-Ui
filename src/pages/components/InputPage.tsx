import Input from "@/components/Input/Input"; // adjust path if needed
import CodeBlock from "@/components/Personal/CodeBlock"; // your reusable CodeBlock component
import ComponentDemo from "@/pages/ComponentsDemo"; // your reusable ComponentDemo
import PropsTable from "@/components/Personal/PropsTable";

const InputPage = () => {
  const basicUsageCode = `<Input placeholder="Enter text" />
  <Input placeholder="Username" />`;

  const variantsCode = `<div className="flex flex-col gap-4">
    <Input placeholder="Default input" />
    <Input placeholder="Outline input" />
    <Input placeholder="Disabled input" disabled />
  </div>`;

  const sizesCode = `<div className="flex flex-col gap-4">
    <Input placeholder="Small input" className="py-1 text-sm" />
    <Input placeholder="Medium input" className="py-2 text-base" />
    <Input placeholder="Large input" className="py-3 text-lg" />
  </div>`;

  const propsData = [
    {
      prop: "placeholder",
      type: "string",
      default: "undefined",
      description: "Placeholder text inside the input",
    },
    {
      prop: "type",
      type: "string",
      default: `"text"`,
      description: "Input type (text, password, email, etc.)",
    },
    {
      prop: "value",
      type: "string",
      default: "undefined",
      description: "Value of the input",
    },
    {
      prop: "onChange",
      type: "(e: React.ChangeEvent<HTMLInputElement>) => void",
      default: "undefined",
      description: "Change event handler",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Input</h1>
        <p className="text-gray-600 text-lg">
          Input component for user forms with standard styling and easy
          customization.
        </p>
      </div>

      {/* Usage */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <CodeBlock code={basicUsageCode} />
      </section>

      {/* Examples */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Examples</h2>

        {/* Variants */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Variants</h3>
          <ComponentDemo code={variantsCode}>
            <div className="flex flex-col gap-4">
              <Input placeholder="Default input" />
              <Input placeholder="Outline input" />
              <Input placeholder="Disabled input" disabled />
            </div>
          </ComponentDemo>
        </div>

        {/* Sizes */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Sizes</h3>
          <ComponentDemo code={sizesCode}>
            <div className="flex flex-col gap-4">
              <Input placeholder="Small input" className="py-1 text-sm" />
              <Input placeholder="Medium input" className="py-2 text-base" />
              <Input placeholder="Large input" className="py-3 text-lg" />
            </div>
          </ComponentDemo>
        </div>
      </section>

      {/* Props Table */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default InputPage;
