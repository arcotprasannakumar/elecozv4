import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SearchBar({
  value,
  initialValue = "",
  onChange,
  onSubmit,
  title,
  description,
  placeholder = "Search products, brands, or categories",
  submitLabel = "Search",
  compact = false,
}) {
  const navigate = useNavigate();
  const isControlled = typeof value === "string";
  const [localValue, setLocalValue] = useState(initialValue);

  useEffect(() => {
    if (!isControlled) {
      setLocalValue(initialValue);
    }
  }, [initialValue, isControlled]);

  const currentValue = isControlled ? value : localValue;

  const handleChange = (event) => {
    const nextValue = event.target.value;

    if (!isControlled) {
      setLocalValue(nextValue);
    }

    onChange?.(event);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedValue = currentValue.trim();

    if (onSubmit) {
      onSubmit(trimmedValue);
      return;
    }

    if (trimmedValue) {
      navigate(`/products?search=${encodeURIComponent(trimmedValue)}`);
      return;
    }

    navigate("/products");
  };

  return (
    <section className={compact ? "" : "page-section pt-4 md:pt-6"}>
      <div
        className={
          compact
            ? "rounded-[26px] border border-[#e2e8f0] bg-[#f8fafc] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
            : "section-panel overflow-hidden p-5 sm:p-6 lg:p-7"
        }
      >
        {title || description ? (
          <div className="mb-5">
            {title ? (
              <h2 className="text-[26px] font-semibold tracking-[-0.045em] text-[#111827]">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-2 text-sm leading-6 text-[#667085]">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-[24px] border border-[#e1e7ef] bg-white p-2 shadow-[0_14px_34px_rgba(15,23,42,0.05)] sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div className="flex min-h-[56px] items-center gap-3 rounded-[20px] border border-transparent bg-[#f8fafc] px-4">
            <Search size={18} className="text-[#98a2b3]" />
            <input
              type="text"
              value={currentValue}
              onChange={handleChange}
              placeholder={placeholder}
              className="w-full border-0 bg-transparent p-0 text-[15px] text-[#111827] outline-none placeholder:text-[#98a2b3]"
            />
          </div>

          <button
            type="submit"
            className="primary-button min-h-[56px] rounded-[20px] px-6"
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}

export default SearchBar;
