import { CodeExample } from '@/components/ui/code-example';
import { SectionLabel } from '@/components/ui/section-label';

export function MutationMentalModel() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Server action contract</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">A write is a public boundary.</h3>
        <CodeExample
          code={`'use server';

export async function renameTask(input: FormData) {
  const values = parseRenameTask(input);
  const actor = await requireActor();

  await authorizeTask(actor.id, values.taskId);
  await updateTask(values);
  revalidateTag('tasks');

  return { ok: true } as const;
}`}
          explanation="The action transport does not authorize the caller. Validate input, authorize the actor, perform one write, then invalidate only data that write owns."
          filename="app/tasks/actions.ts"
          language="tsx"
          tone="recommended"
        />
      </article>
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Concurrency contract</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">A retry must mean one write.</h3>
        <dl className="mt-5 grid gap-5 text-sm leading-6 text-muted">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">Idempotency key</dt>
            <dd className="mt-2">
              Store the caller-provided key with the result so a network retry returns the original outcome instead of
              creating another command.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">Version check</dt>
            <dd className="mt-2">
              Reject stale edits when the submitted version no longer matches; return a recoverable conflict rather than
              overwriting newer work.
            </dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
