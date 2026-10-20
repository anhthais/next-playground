'use client';

import Image from 'next/image';
import { useActionState, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectItem } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { createProductAction } from '@/features/studio/actions';
import { initialStudioActionState, type StudioCategory, type StudioImage } from '@/features/studio/types';

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
] as const;

export function CreateProductForm({ categories, images }: { categories: readonly StudioCategory[]; images: readonly StudioImage[] }) {
  const [state, action, pending] = useActionState(createProductAction, initialStudioActionState);
  const [selectedPath, setSelectedPath] = useState(images[0]?.path ?? '');
  const [uploadPreview, setUploadPreview] = useState('');
  const [dimensions, setDimensions] = useState({ width: images[0]?.width ?? 1, height: images[0]?.height ?? 1 });
  const [alt, setAlt] = useState(images[0]?.alt ?? '');
  const [dimensionsReady, setDimensionsReady] = useState(true);
  const selectedImage = images.find((image) => image.path === selectedPath);

  useEffect(() => () => {
    if (uploadPreview) {
      URL.revokeObjectURL(uploadPreview);
    }
  }, [uploadPreview]);

  return (
    <form action={action} className="grid gap-5">
      <input name="imageSource" type="hidden" value={uploadPreview ? 'upload' : 'library'} />
      <input name="libraryImagePath" type="hidden" value={selectedPath} />
      <input name="imageWidth" type="hidden" value={dimensions.width} />
      <input name="imageHeight" type="hidden" value={dimensions.height} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.8fr)]">
        <section className="grid content-start gap-5 rounded-2xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-semibold [&_label]:text-muted-foreground [&_textarea]:min-h-28">
          <div className="grid gap-1"><p className="eyebrow">Product details</p><h2 className="m-0 text-2xl tracking-[-0.04em]">Create a product</h2></div>
          <Label>Slug<Input aria-invalid={Boolean(state.fieldErrors?.slug?.length)} autoCapitalize="none" autoComplete="off" name="slug" placeholder="walnut-monitor-shelf" required />{state.fieldErrors?.slug?.map((error) => <FieldError key={error}>{error}</FieldError>)}</Label>
          <Label>Name<Input aria-invalid={Boolean(state.fieldErrors?.name?.length)} name="name" required />{state.fieldErrors?.name?.map((error) => <FieldError key={error}>{error}</FieldError>)}</Label>
          <Label>Description<Textarea aria-invalid={Boolean(state.fieldErrors?.description?.length)} name="description" required />{state.fieldErrors?.description?.map((error) => <FieldError key={error}>{error}</FieldError>)}</Label>
          <Select aria-invalid={Boolean(state.fieldErrors?.categorySlug?.length)} className="w-full" defaultValue={categories[0]?.slug} label="Category" name="categorySlug">{categories.map((category) => <SelectItem id={category.slug} key={category.slug}>{category.name}</SelectItem>)}</Select>
          <div className="grid gap-4 sm:grid-cols-2">
            <Label>Price cents<Input aria-invalid={Boolean(state.fieldErrors?.priceAmount?.length)} min={0} name="priceAmount" required type="number" defaultValue={0} /></Label>
            <Label>Initial stock<Input aria-invalid={Boolean(state.fieldErrors?.availableQuantity?.length)} min={0} name="availableQuantity" required type="number" defaultValue={0} /></Label>
          </div>
          <Select aria-invalid={Boolean(state.fieldErrors?.status?.length)} className="w-full" defaultValue="draft" label="Status" name="status">{statusOptions.map((status) => <SelectItem id={status.value} key={status.value}>{status.label}</SelectItem>)}</Select>
        </section>

        <section className="grid content-start gap-4 rounded-2xl border bg-surface p-[clamp(1.25rem,3vw,2rem)]">
          <div className="grid gap-1"><p className="eyebrow">Product media</p><h2 className="m-0 text-xl tracking-[-0.03em]">Choose an image</h2><p className="m-0 text-sm text-muted-foreground">Select from the library or upload a new image.</p></div>
          <div className="grid grid-cols-3 gap-2">
            {images.map((image) => {
              const isSelected = !uploadPreview && selectedPath === image.path;
              return (
                <button
                  aria-label={`Select ${image.alt}`}
                  aria-pressed={isSelected}
                  className="group/image relative aspect-square overflow-hidden rounded-xl border-2 border-transparent bg-muted transition duration-200 ease-out hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg active:scale-[0.97] aria-pressed:scale-[0.98] aria-pressed:border-primary aria-pressed:ring-2 aria-pressed:ring-primary/40 motion-reduce:transform-none motion-reduce:transition-none"
                  key={image.path}
                  onClick={() => {
                    setSelectedPath(image.path);
                    setAlt(image.alt);
                    setDimensions({ width: image.width, height: image.height });
                    setDimensionsReady(true);
                    setUploadPreview((url) => {
                      if (url) {
                        URL.revokeObjectURL(url);
                      }
                      return '';
                    });
                  }}
                  type="button"
                >
                  <Image alt={image.alt} className="object-cover transition-transform duration-300 group-hover/image:scale-105 motion-reduce:transition-none" fill sizes="(max-width: 1280px) 28vw, 160px" src={image.path} />
                  <span className="absolute inset-0 bg-primary/0 transition-colors duration-200 group-hover/image:bg-primary/10" />
                  {isSelected ? <span aria-hidden="true" className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow">✓</span> : null}
                </button>
              );
            })}
          </div>
          <Label className="cursor-pointer rounded-xl border border-dashed p-4 text-center text-sm font-semibold text-foreground transition hover:border-primary">
            Upload image · PNG, JPEG or WebP · max 5 MB
            <input accept="image/png,image/jpeg,image/webp" className="sr-only" name="imageFile" onChange={(event) => { const file = event.currentTarget.files?.[0]; if (!file) { return; } setDimensionsReady(false); const preview = URL.createObjectURL(file); setUploadPreview((url) => { if (url) { URL.revokeObjectURL(url); } return preview; }); setSelectedPath(''); setAlt(file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')); const probe = new window.Image(); probe.onload = () => { setDimensions({ width: probe.naturalWidth, height: probe.naturalHeight }); setDimensionsReady(true); URL.revokeObjectURL(probe.src); }; probe.onerror = () => { setDimensionsReady(true); URL.revokeObjectURL(probe.src); }; probe.src = URL.createObjectURL(file); }} type="file" />
          </Label>
          {state.fieldErrors?.imageFile?.map((error) => <FieldError key={error}>{error}</FieldError>)}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            {uploadPreview ? <Image alt={alt || 'Selected product image'} className="object-cover" fill src={uploadPreview} unoptimized /> : selectedImage ? <Image alt={alt || selectedImage.alt} className="object-cover" fill sizes="(max-width: 1280px) 90vw, 400px" src={selectedImage.path} /> : <div className="grid h-full place-items-center text-sm text-muted-foreground">Choose an image</div>}
          </div>
          <Label>Image description<input className="h-9 rounded-lg border border-input bg-transparent px-3 text-sm text-foreground" maxLength={300} name="imageAlt" onChange={(event) => setAlt(event.target.value)} required value={alt} /></Label>
          {state.fieldErrors?.libraryImagePath?.map((error) => <FieldError key={error}>{error}</FieldError>)}
        </section>
      </div>
      {state.message ? <p aria-live="polite" className="m-0 text-sm text-muted-foreground" role="status">{state.message}</p> : null}
      <div className="flex justify-end"><Button isDisabled={pending || !dimensionsReady || categories.length === 0 || (!selectedImage && !uploadPreview)} type="submit">{pending ? 'Creating product…' : 'Create product'}</Button></div>
    </form>
  );
}
