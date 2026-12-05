import { publicUserDto } from '../users/dto.js';
export function anonymousMessageDto(m, sender) { const accepted = m.identityRequest?.status === 'accepted'; const out={ id:String(m._id), text:m.text, requestStatus:m.identityRequest?.status ?? null, createdAt:m.createdAt }; if (accepted) { out.sender=publicUserDto(sender); out.conversationId=String(m.conversation._id); } return out; }
