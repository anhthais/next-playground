import type { CartMutationMode } from '@/features/cart/contracts';
import {
  CartMutationInputError,
  cartResultStatus,
  parseCartMutationInput,
} from '@/features/cart/contracts';
import { getCartView } from '@/features/cart/repository';
import { mutateCart } from '@/features/cart/service';
import { verifySession } from '@/lib/auth/dal';

async function requireShopper() {
  const viewer = await verifySession();
  if (!viewer) {
    return Response.json(
      { status: 'failure', message: 'Choose the demo shopper before changing the cart.' },
      { status: 401 },
    );
  }
  if (viewer.role !== 'shopper') {
    return Response.json(
      { status: 'failure', message: 'The active identity cannot use a shopper cart.' },
      { status: 403 },
    );
  }
  return viewer;
}

async function handleMutation(request: Request, mode: CartMutationMode, viewerId: string) {
  try {
    const input = parseCartMutationInput(await request.json(), mode);
    const result = await mutateCart(viewerId, input, mode);
    return Response.json(result, { status: cartResultStatus(result) });
  } catch (error) {
    if (error instanceof CartMutationInputError || error instanceof SyntaxError) {
      return Response.json(
        { status: 'validation-error', message: 'Invalid cart request.' },
        { status: 400 },
      );
    }
    return Response.json({ status: 'failure', message: 'Cart update failed.' }, { status: 500 });
  }
}

export async function GET() {
  const viewer = await requireShopper();
  if (viewer instanceof Response) {
    return viewer;
  }
  return Response.json(await getCartView(viewer.id));
}

export async function POST(request: Request) {
  const viewer = await requireShopper();
  if (viewer instanceof Response) {
    return viewer;
  }
  return handleMutation(request, 'add', viewer.id);
}

export async function PATCH(request: Request) {
  const viewer = await requireShopper();
  if (viewer instanceof Response) {
    return viewer;
  }
  return handleMutation(request, 'set', viewer.id);
}

export async function DELETE(request: Request) {
  const viewer = await requireShopper();
  if (viewer instanceof Response) {
    return viewer;
  }
  return handleMutation(request, 'remove', viewer.id);
}
