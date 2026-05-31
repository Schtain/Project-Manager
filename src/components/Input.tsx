import { forwardRef, type ComponentPropsWithRef } from 'react';

interface BaseProps {
  label: string;
}

interface TextareaSpecificProps
  extends BaseProps, ComponentPropsWithRef<'textarea'> {
  textarea: true;
}

interface InputSpecificProps extends BaseProps, ComponentPropsWithRef<'input'> {
  textarea?: false;
}

type InputProps = TextareaSpecificProps | InputSpecificProps;

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  function Inpit(props, ref) {
    const { label, textarea, ...rest } = props;

    const classes =
      'w-full rounded-sm border-b-2 border-stone-300 bg-stone-200 p-1 text-stone-600 focus:border-stone-600 focus:outline-none';

    return (
      <p className="my-4 flex flex-col gap-1">
        <label className="text-sm font-bold text-stone-500 uppercase">
          {label}
        </label>

        {textarea ? (
          <textarea
            {...(rest as ComponentPropsWithRef<'textarea'>)}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={classes}
          />
        ) : (
          <input
            {...(rest as ComponentPropsWithRef<'input'>)}
            ref={ref as React.Ref<HTMLInputElement>}
            className={classes}
          />
        )}
      </p>
    );
  },
);

export default Input;
