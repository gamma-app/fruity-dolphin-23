
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class UpdateCardInput {
    id: string;
    docId: string;
    title?: Nullable<string>;
    content?: Nullable<JSON>;
    text?: Nullable<string>;
    position?: Nullable<number>;
    depth?: Nullable<number>;
    parentId?: Nullable<string>;
    archived?: Nullable<boolean>;
}

export class CreateDocInput {
    title?: Nullable<string>;
    createdById: string;
}

export class UpdateDocInput {
    title?: Nullable<string>;
    content?: Nullable<string>;
    updatedById?: Nullable<string>;
}

export class Card {
    id: string;
    docId?: Nullable<string>;
    title?: Nullable<string>;
    content?: Nullable<JSON>;
    text?: Nullable<string>;
    depth?: Nullable<number>;
    position?: Nullable<number>;
    parentId?: Nullable<string>;
    hash?: Nullable<string>;
    archived?: Nullable<boolean>;
    createdTime: DateTime;
    updatedTime: DateTime;
}

export abstract class IQuery {
    abstract cards(docId: string): Card[] | Promise<Card[]>;

    abstract docs(): Doc[] | Promise<Doc[]>;

    abstract doc(id: string): Nullable<Doc> | Promise<Nullable<Doc>>;

    abstract users(): User[] | Promise<User[]>;

    abstract user(id: string): Nullable<User> | Promise<Nullable<User>>;
}

export abstract class IMutation {
    abstract updateCard(input: UpdateCardInput): Card | Promise<Card>;

    abstract createDoc(input: CreateDocInput): Doc | Promise<Doc>;

    abstract updateDoc(id: string, input: UpdateDocInput): Doc | Promise<Doc>;

    abstract deleteDoc(id: string): Doc | Promise<Doc>;
}

export class Doc {
    id: string;
    title: string;
    content?: Nullable<string>;
    titleCardId?: Nullable<string>;
    titleCardHash?: Nullable<string>;
    createdAt: DateTime;
    updatedAt: DateTime;
    createdBy: User;
    updatedBy: User;
}

export class User {
    id: string;
    name: string;
    avatarUrl?: Nullable<string>;
    role: string;
    createdAt: DateTime;
}

export type DateTime = any;
export type JSON = any;
type Nullable<T> = T | null;
