export type User = {
    userId: number;
    userName: string;
    userEmail: string;
    createdAt: string;
};

export type UserSummary = Pick<User, 'userId' | 'userName' | 'userEmail'>;

export type LoginInput = {
    userEmail: string;
    password: string;
};

export type RegisterInput = LoginInput & {
    userName: string;
};

export type LoginResponse = {
    accessToken: string;
};
