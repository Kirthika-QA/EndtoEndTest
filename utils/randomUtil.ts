import {faker} from '@faker-js/faker';

export class RandomUtil {
    static generateRandomEmail(): string {
        return faker.internet.email();
    }

    static generateRandomPassword(): string {
        return faker.internet.password();
    }

    static generateRandomUsername(): string {
        return faker.internet.username();
    }
}