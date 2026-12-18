export declare const getRecentMessages: (roomId: string, limit?: number) => Promise<(import("mongoose").Document<unknown, {}, {
    roomId: string;
    sender: string;
    text: string;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    roomId: string;
    sender: string;
    text: string;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>)[]>;
export declare const createMessage: (data: {
    roomId: string;
    sender: string;
    text: string;
}) => Promise<import("mongoose").Document<unknown, {}, {
    roomId: string;
    sender: string;
    text: string;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    roomId: string;
    sender: string;
    text: string;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>>;
//# sourceMappingURL=messageService.d.ts.map