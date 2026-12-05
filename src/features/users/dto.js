export const publicUserDto = (u) => ({ username: u.username });
export const userDto = (u) => ({ id: String(u._id), username: u.username, email: u.email });
