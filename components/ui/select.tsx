'use client';

import { cn } from 'cn';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import * as React from 'react';
import {
  Button,
  ListBox,
  ListBoxItem,
  type ListBoxItemProps,
  ListBoxSection,
  type ListBoxSectionProps,
  Popover as AriaPopover,
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  SelectValue,
} from 'react-aria-components';

import { FieldDescription, FieldError } from './field';
import { Label } from './label';

const triggerClassName =
  'group flex h-8 w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1 text-left text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50';

export interface SelectProps<T, M extends 'single' | 'multiple' = 'single'> extends Omit<
  AriaSelectProps<T, M>,
  'children'
> {
  popoverClassName?: string;
  label?: string;
  description?: string;
  errorMessage?: string;
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
}

function Select<T, M extends 'single' | 'multiple' = 'single'>({
  className,
  popoverClassName,
  label,
  description,
  errorMessage,
  children,
  items,
  ...props
}: SelectProps<T, M>) {
  return (
    <AriaSelect
      {...props}
      data-slot="select"
      className={cn('group/select relative flex w-full flex-col gap-1.5', className)}
    >
      {label && <Label>{label}</Label>}
      <Button className={triggerClassName}>
        <SelectValue className="min-w-0 flex-1 truncate">
          {({ selectedText, isPlaceholder }) => (
            <span className={cn(isPlaceholder && 'text-muted-foreground')}>{selectedText}</span>
          )}
        </SelectValue>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform group-aria-expanded/select:rotate-180"
        />
      </Button>
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{errorMessage}</FieldError>
      <AriaPopover className={cn('z-50 min-w-(--trigger-width) overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none', popoverClassName)}>
        <ListBox
          items={items}
          className="max-h-[inherit] min-w-full overflow-auto outline-none"
        >
          {children}
        </ListBox>
      </AriaPopover>
    </AriaSelect>
  );
}

function SelectItem<T>({
  className,
  children,
  textValue,
  ...props
}: Omit<ListBoxItemProps<T>, 'children'> & { children: React.ReactNode }) {
  return (
    <ListBoxItem
      {...props}
      textValue={textValue ?? (typeof children === 'string' ? children : undefined)}
      className={cn(
        'group/item relative flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[focused]:bg-accent data-[focused]:text-accent-foreground',
        className,
      )}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <CheckIcon
        aria-hidden="true"
        className="invisible size-4 shrink-0 group-data-[selected]/item:visible"
      />
    </ListBoxItem>
  );
}

function SelectSection<T>(props: ListBoxSectionProps<T>) {
  return <ListBoxSection {...props} />;
}

export { Select, SelectItem, SelectSection };
