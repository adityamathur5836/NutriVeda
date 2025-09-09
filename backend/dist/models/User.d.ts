import { User, RegisterRequest } from '@/types';
export declare class UserModel {
    static findByEmail(email: string): Promise<User | null>;
    static findById(id: string): Promise<User | null>;
    static create(userData: RegisterRequest): Promise<User>;
    static updateById(id: string, updates: Partial<User>): Promise<User | null>;
    static updatePassword(id: string, newPassword: string): Promise<boolean>;
    static deleteById(id: string): Promise<boolean>;
    static verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
    static getAllDoctors(): Promise<User[]>;
    static getUserStats(): Promise<any>;
}
//# sourceMappingURL=User.d.ts.map