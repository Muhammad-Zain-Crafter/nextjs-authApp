type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserProfile({params}: Props) {
    const {id} = await params;
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="">
                Profile
            </h1>
            <br></br>
            <p className="text-4xl">
                Profile page {id}
            </p>
        </div>
    )
}