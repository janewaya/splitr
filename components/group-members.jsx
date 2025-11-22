"use client"

import { useConvexQuery } from '@/hooks/user-convex-query';
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { api } from '@/convex/_generated/api';
import { Badge } from './ui/badge';

const GroupMembers = ({ members }) => {
    const { data: currentUser } = useConvexQuery(api.users.getCurrentUser);

    if (!members?.length || !currentUser) {
        return (
            <div className="text-center py-4 text-muted-foreground">
                No members in this group
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {members.map((member) => (
                <div
                    key={member._id}
                    className="flex items-center justify-between"
                >
                    {member.id === currentUser._id ? (
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={member.imageUrl} />
                                    <AvatarFallback>{member.name?.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="flex gap-2">
                                        <span className="text-sm">{member.name}</span>
                                        <Badge variant="outline" className="text-xs py-0 h-5">
                                            You
                                        </Badge>
                                    </div>
                                    <span className="text-xs text-muted-foregorund">Admin</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={member.imageUrl} />
                                <AvatarFallback>{member.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{member.name}</span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
};

export default GroupMembers;