import { Button } from "../../../components/ui/Button";
import { Icon } from "../../../components/ui/Icon";

import { useModalStore } from "../../../stores/useModalStore";
import { useGetProjects } from "../../projects/hooks/useGetProjects";

interface CreateTaskButtonProps {
    slug?: string;
}

export const CreateTaskButton = ({slug}: CreateTaskButtonProps) => {
    const {openModal} = useModalStore();
    const {projectsData, isLoading} = useGetProjects(slug || "");
    const projects = projectsData?.data?.projects || [];
    return(
        <Button 
            type="button" 
            onClick={() => openModal({
                activeModal: "create_task",
                modalData: {projects, isLoading}
            })}
            className="flex gap-1 font-semibold items-center justify-center cursor-pointer h-full py-2 pl-4 pr-2 text-sm text-black rounded-full bg-app-button"
        >
            New Task
            <Icon name="plus" size={16}/>
        </Button>
    );
};