import handler from '../.open-next/worker.js';
import { scheduled } from './reconcile.mjs';

// Known scanner targets have no corresponding application route or public asset.
const privateDirectory = /^\/(?:\.git|\.svn|\.hg|\.aws|\.elasticbeanstalk|\.settings|wp-admin|wp-content|wp-includes)(?:\/|$)/i;
const privateFile = /(?:\/\.env(?:\.|$)|\.sql(?:\.(?:zip|gz))?$)/i;
const worker = {
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (privateDirectory.test(pathname) || privateFile.test(pathname)) {
      return new Response(request.method === 'HEAD' ? null : 'Not Found', { status: 404 });
    }
    return handler.fetch(request, env, ctx);
  },
  scheduled,
};

export default worker;
