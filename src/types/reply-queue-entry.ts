import { PhoenixOkReply, PhoenixReply } from './reply.js'
import {
  PhoenixConnectionError,
  PhoenixInternalServerError,
  PhoenixRespondedWithError,
} from './errors.js'

/**
 * A container object representing a promise waiting on a reply from the Phoenix server.
 */
export type ReplyQueueEntry = {
  onReply: (reply: PhoenixOkReply) => void
  onError: (
    error: PhoenixConnectionError | PhoenixInternalServerError | PhoenixRespondedWithError
  ) => void
}
